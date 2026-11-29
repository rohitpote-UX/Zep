import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    return false;
  }
  return timingSafeEqual(bufA, bufB);
}

export async function POST(request: Request) {
  const expectedSecret = process.env.REVALIDATE_SECRET?.trim();
  const providedSecret = request.headers.get("x-zep-revalidate-secret")?.trim() ?? "";

  if (!expectedSecret || !safeCompare(providedSecret, expectedSecret)) {
    return NextResponse.json(
      { ok: false, message: "Unauthorized revalidation request." },
      { status: 401 }
    );
  }

  let tags: string[] = [];
  try {
    const body = (await request.json()) as { tags?: unknown };
    if (Array.isArray(body.tags)) {
      tags = body.tags.filter((t): t is string => typeof t === "string" && t.length > 0);
    }
  } catch {
    // Allow empty payload to revalidate layout cleanly
  }

  for (const tag of tags) {
    revalidateTag(tag, "max");
  }
  revalidatePath("/", "layout");

  return NextResponse.json({
    ok: true,
    revalidated: tags,
    timestamp: new Date().toISOString(),
  });
}
