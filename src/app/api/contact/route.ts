import { NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/api/endpoints";
import {
  createContactInquirySchema,
  type ContactValidationMessages,
} from "@/lib/validation/contact";

async function loadContactMessages(locale: string): Promise<{
  validation: ContactValidationMessages;
  api: {
    invalidJson: string;
    validationError: string;
    backendUnreachable: string;
    notConfigured: string;
  };
}> {
  const safeLocale = locale === "mr" ? "mr" : "en";
  const bundle = (await import(`../../../../messages/${safeLocale}.json`)).default;
  return {
    validation: bundle.forms.validation,
    api: bundle.forms.api,
  };
}

export async function POST(request: Request) {
  const requestedLocale = request.headers.get("x-zep-locale") ?? "en";
  const messages = await loadContactMessages(requestedLocale);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        code: "INVALID_JSON",
        message: messages.api.invalidJson,
      },
      { status: 400 }
    );
  }

  const schema = createContactInquirySchema(messages.validation);
  const parsed = schema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        code: "VALIDATION_ERROR",
        message: messages.api.validationError,
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Forward to Laravel REST API v1 when configured
  const laravelApiBase =
    process.env.LARAVEL_API_URL?.trim().replace(/\/+$/, "") || getApiBaseUrl();

  if (laravelApiBase) {
    try {
      const bodyObj = rawBody as Record<string, unknown>;
      const upstream = await fetch(`${laravelApiBase}/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: parsed.data.fullName,
          phone: parsed.data.phone,
          email: parsed.data.email,
          interested_service: parsed.data.service,
          project_location: parsed.data.projectLocation,
          message: parsed.data.message,
          consent: parsed.data.consent,
          source_page:
            typeof bodyObj.source_page === "string"
              ? bodyObj.source_page
              : "/contact",
          website_url:
            typeof bodyObj.website_url === "string" ? bodyObj.website_url : "",
        }),
      });

      const payload = (await upstream.json()) as Record<string, unknown>;
      return NextResponse.json(
        {
          ...payload,
          ok: upstream.ok,
          delivered: upstream.ok,
        },
        { status: upstream.status }
      );
    } catch {
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          code: "BACKEND_UNREACHABLE",
          message: messages.api.backendUnreachable,
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      delivered: false,
      code: "DELIVERY_NOT_CONFIGURED",
      message: messages.api.notConfigured,
    },
    { status: 503 }
  );
}
