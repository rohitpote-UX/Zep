import { getApiBaseUrl } from "./endpoints";
import type { ApiErrorPayload, ApiResponse } from "./types";

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code?: string;
  public readonly fieldErrors?: Record<string, string[]>;

  constructor(
    payload: ApiErrorPayload & { fieldErrors?: Record<string, string[]> }
  ) {
    super(payload.message);
    this.name = "ApiClientError";
    this.status = payload.status;
    this.code = payload.code;
    this.fieldErrors = payload.fieldErrors;
  }
}

export interface RequestOptions {
  readonly method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  readonly body?: unknown;
  readonly headers?: Record<string, string>;
  readonly signal?: AbortSignal;
  readonly cache?: RequestCache;
  readonly next?: NextFetchRequestConfig;
}

export interface ApiEnvelope<T, M = Record<string, unknown>> {
  readonly data: T;
  readonly meta?: M;
  readonly message?: string;
}

/**
 * Typed HTTP client targeting Laravel REST API v1 (/api/v1).
 * Never exposes private admin tokens or secrets in browser code.
 */
export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    throw new ApiClientError({
      message: "NEXT_PUBLIC_API_URL is not configured.",
      status: 503,
      code: "API_NOT_CONFIGURED",
    });
  }

  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = `${baseUrl}${normalizedEndpoint}`;
  const isFormData =
    typeof FormData !== "undefined" && options.body instanceof FormData;

  const headers: Record<string, string> = {
    Accept: "application/json",
    ...options.headers,
  };
  if (!isFormData && options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const requestSignal =
    options.signal ??
    (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function"
      ? AbortSignal.timeout(8000)
      : undefined);

  const response = await fetch(url, {
    method: options.method ?? "GET",
    headers,
    body: isFormData
      ? (options.body as FormData)
      : options.body !== undefined
        ? JSON.stringify(options.body)
        : undefined,
    signal: requestSignal,
    cache: options.cache,
    next: options.next,
  });

  if (!response.ok) {
    let message = `API request failed with status ${response.status}`;
    let code = "API_HTTP_ERROR";
    let fieldErrors: Record<string, string[]> | undefined;

    try {
      const errorJson = (await response.json()) as {
        message?: string;
        code?: string;
        errors?: Record<string, string[]>;
      };
      if (errorJson.message) message = errorJson.message;
      if (errorJson.code) code = errorJson.code;
      if (errorJson.errors) fieldErrors = errorJson.errors;
    } catch {
      // Ignore non-JSON error body
    }

    throw new ApiClientError({
      message,
      status: response.status,
      code,
      fieldErrors,
    });
  }

  const data = (await response.json()) as T;
  return {
    data,
    status: response.status,
    ok: true,
  };
}
