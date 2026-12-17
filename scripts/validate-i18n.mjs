import fs from "node:fs";
import path from "node:path";

const MESSAGES_DIR = path.join(process.cwd(), "messages");
const EN_PATH = path.join(MESSAGES_DIR, "en.json");
const MR_PATH = path.join(MESSAGES_DIR, "mr.json");

/**
 * Lightweight tokenizer check to catch duplicate object keys in JSON files
 * (since JSON.parse silently keeps only the last occurrence).
 */
function findDuplicateKeys(rawJson, fileLabel) {
  const duplicates = [];
  const stack = [new Set()];
  let i = 0;
  const len = rawJson.length;

  function skipWs() {
    while (i < len && /\s/.test(rawJson[i])) i++;
  }

  function readString() {
    i++; // skip opening "
    let out = "";
    while (i < len) {
      const ch = rawJson[i];
      if (ch === "\\") {
        out += ch + (rawJson[i + 1] ?? "");
        i += 2;
        continue;
      }
      if (ch === '"') {
        i++;
        return out;
      }
      out += ch;
      i++;
    }
    return out;
  }

  function scanValue() {
    skipWs();
    if (i >= len) return;
    const ch = rawJson[i];
    if (ch === "{") {
      i++;
      const keys = new Set();
      stack.push(keys);
      skipWs();
      if (rawJson[i] === "}") {
        i++;
        stack.pop();
        return;
      }
      while (i < len) {
        skipWs();
        if (rawJson[i] !== '"') break;
        const key = readString();
        if (keys.has(key)) {
          duplicates.push(`${fileLabel}: duplicate key "${key}"`);
        }
        keys.add(key);
        skipWs();
        if (rawJson[i] === ":") i++;
        scanValue();
        skipWs();
        if (rawJson[i] === ",") {
          i++;
          continue;
        }
        if (rawJson[i] === "}") {
          i++;
          break;
        }
        break;
      }
      stack.pop();
    } else if (ch === "[") {
      i++;
      skipWs();
      if (rawJson[i] === "]") {
        i++;
        return;
      }
      while (i < len) {
        scanValue();
        skipWs();
        if (rawJson[i] === ",") {
          i++;
          continue;
        }
        if (rawJson[i] === "]") {
          i++;
          break;
        }
        break;
      }
    } else if (ch === '"') {
      readString();
    } else {
      while (i < len && !/[\s,}\]]/.test(rawJson[i])) i++;
    }
  }

  scanValue();
  return duplicates;
}

function extractPlaceholders(str) {
  const matches = str.match(/\{[a-zA-Z0-9_]+\}/g) || [];
  return [...new Set(matches)].sort();
}

function collectLeaves(node, prefix = "", map = new Map()) {
  if (node === null || typeof node !== "object" || Array.isArray(node)) {
    map.set(prefix, node);
    return map;
  }
  for (const [k, v] of Object.entries(node)) {
    const nextPath = prefix ? `${prefix}.${k}` : k;
    if (v !== null && typeof v === "object" && !Array.isArray(v)) {
      map.set(nextPath, "__OBJECT__");
      collectLeaves(v, nextPath, map);
    } else {
      map.set(nextPath, v);
    }
  }
  return map;
}

function main() {
  const errors = [];

  if (!fs.existsSync(EN_PATH) || !fs.existsSync(MR_PATH)) {
    console.error("Missing messages/en.json or messages/mr.json");
    process.exit(1);
  }

  const rawEn = fs.readFileSync(EN_PATH, "utf8");
  const rawMr = fs.readFileSync(MR_PATH, "utf8");

  errors.push(...findDuplicateKeys(rawEn, "en.json"));
  errors.push(...findDuplicateKeys(rawMr, "mr.json"));

  let enJson;
  let mrJson;
  try {
    enJson = JSON.parse(rawEn);
  } catch (err) {
    errors.push(`Invalid JSON in messages/en.json: ${err.message}`);
  }
  try {
    mrJson = JSON.parse(rawMr);
  } catch (err) {
    errors.push(`Invalid JSON in messages/mr.json: ${err.message}`);
  }

  if (errors.length > 0 || !enJson || !mrJson) {
    for (const e of errors) console.error("ERROR:", e);
    process.exit(1);
  }

  const enMap = collectLeaves(enJson);
  const mrMap = collectLeaves(mrJson);

  for (const [key, enVal] of enMap.entries()) {
    if (!mrMap.has(key)) {
      errors.push(`Missing key in mr.json: ${key}`);
      continue;
    }
    const mrVal = mrMap.get(key);
    if (enVal === "__OBJECT__" && mrVal !== "__OBJECT__") {
      errors.push(
        `Nesting mismatch at "${key}": object in en.json, leaf in mr.json`,
      );
      continue;
    }
    if (enVal !== "__OBJECT__" && mrVal === "__OBJECT__") {
      errors.push(
        `Nesting mismatch at "${key}": leaf in en.json, object in mr.json`,
      );
      continue;
    }
    if (typeof enVal === "string") {
      if (typeof mrVal !== "string") {
        errors.push(`Type mismatch at "${key}": expected string in mr.json`);
        continue;
      }
      if (enVal.trim().length > 0 && mrVal.trim().length === 0) {
        errors.push(`Empty Marathi translation at "${key}"`);
      }
      const enVars = extractPlaceholders(enVal).join(",");
      const mrVars = extractPlaceholders(mrVal).join(",");
      if (enVars !== mrVars) {
        errors.push(
          `Placeholder mismatch at "${key}": en=[${enVars}] vs mr=[${mrVars}]`,
        );
      }
    }
  }

  for (const key of mrMap.keys()) {
    if (!enMap.has(key)) {
      errors.push(`Extra key in mr.json not present in en.json: ${key}`);
    }
  }

  const leafCount = Array.from(enMap.values()).filter(
    (v) => v !== "__OBJECT__",
  ).length;

  if (errors.length > 0) {
    console.error(`Validation failed with ${errors.length} error(s):`);
    for (const e of errors) console.error(" -", e);
    process.exit(1);
  }

  console.log(
    `OK: messages/en.json and messages/mr.json match cleanly (${leafCount} leaf translation keys validated).`,
  );
}

main();
