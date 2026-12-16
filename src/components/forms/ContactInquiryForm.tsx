"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, MessageCircle, Phone } from "lucide-react";
import { usePathname } from "@/i18n/navigation";
import { ZEP_SERVICE_SLUGS, type ZepServiceKey } from "@/i18n/mappings";
import { zepContact, zepServices } from "@/data/zep";
import { API_ENDPOINTS, getApiBaseUrl } from "@/lib/api/endpoints";
import type { ServiceDetail } from "@/lib/api/types";
import {
  createContactInquirySchema,
  type ContactInquiryInput,
} from "@/lib/validation/contact";
import {
  buildSafeTelHref,
  buildSafeWhatsAppHref,
  cn,
  isPlaceholderValue,
} from "@/lib/utils";
import { Button, Card } from "@/components/ui";

interface SubmissionFeedback {
  readonly status: "success" | "error";
  readonly message: string;
  readonly referenceCode?: string;
}

export interface ContactInquiryFormProps {
  readonly services: readonly ServiceDetail[];
  readonly contactEmail?: string;
  readonly companyName?: string;
}

export function ContactInquiryForm({
  services,
  contactEmail,
  companyName,
}: ContactInquiryFormProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [honeypot, setHoneypot] = useState("");

  const tForms = useTranslations("forms");
  const tContactForm = useTranslations("forms.contact");
  const tValidation = useTranslations("forms.validation");
  const tServices = useTranslations("services");
  const tCommon = useTranslations("common");

  const resolvedCompanyName = companyName ?? tCommon("brandName");

  const localizedSchema = useMemo(
    () =>
      createContactInquirySchema({
        nameMin: tValidation("nameMin"),
        phoneMin: tValidation("phoneMin"),
        phoneMax: tValidation("phoneMax"),
        emailInvalid: tValidation("emailInvalid"),
        serviceRequired: tValidation("serviceRequired"),
        locationMin: tValidation("locationMin"),
        messageMin: tValidation("messageMin"),
        consentRequired: tValidation("consentRequired"),
      }),
    [tValidation]
  );

  const zodContactResolver: Resolver<ContactInquiryInput> = async (values) => {
    const parsed = localizedSchema.safeParse(values);
    if (parsed.success) {
      return { values: parsed.data, errors: {} };
    }

    const fieldErrors: FieldErrors<ContactInquiryInput> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactInquiryInput | undefined;
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = {
          type: issue.code,
          message: issue.message,
        };
      }
    }
    return { values: {}, errors: fieldErrors };
  };

  const initialServiceParam = searchParams.get("service") ?? "";
  const initialProjectParam = searchParams.get("project") ?? "";

  const matchedService = services.find(
    (s) => s.slug === initialServiceParam || s.title === initialServiceParam
  );

  const serviceOptions =
    services.length > 0
      ? services.map((s) => ({
          value: s.title,
          label: ZEP_SERVICE_SLUGS.has(s.slug)
            ? tServices(`items.${s.slug as ZepServiceKey}.title`)
            : locale === "mr" && s.titleMr
              ? s.titleMr
              : s.title,
        }))
      : zepServices.map((s) => ({
          value: s.titleEn,
          label: tServices(`items.${s.slug as ZepServiceKey}.title`),
        }));

  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInquiryInput>({
    resolver: zodContactResolver,
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      service:
        matchedService?.title ??
        serviceOptions[0]?.value ??
        tContactForm("defaultService"),
      projectLocation: "",
      message: initialProjectParam
        ? tContactForm("projectPrefill", { project: initialProjectParam })
        : "",
    },
  });

  const onSubmit = async (values: ContactInquiryInput) => {
    setFeedback(null);

    const apiBase = getApiBaseUrl();
    const targetUrl = apiBase
      ? `${apiBase}${API_ENDPOINTS.enquiries}`
      : "/api/contact";

    const requestBody = apiBase
      ? {
          name: values.fullName,
          phone: values.phone,
          email: values.email,
          interested_service: values.service,
          project_location: values.projectLocation,
          message: values.message,
          consent: values.consent,
          source_page: pathname,
          website_url: honeypot,
        }
      : {
          ...values,
          source_page: pathname,
          website_url: honeypot,
        };

    try {
      const response = await fetch(targetUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(!apiBase ? { "x-zep-locale": locale } : {}),
        },
        body: JSON.stringify(requestBody),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
        data?: { reference_code?: string };
        errors?: Record<string, string[]>;
        fieldErrors?: Record<string, string>;
      };

      const referenceCode = payload.data?.reference_code;
      const confirmedSuccess =
        response.ok && (Boolean(referenceCode) || Boolean(payload.ok && payload.delivered));

      if (confirmedSuccess) {
        setFeedback({
          status: "success",
          referenceCode,
          message: payload.message ?? tContactForm("successDefaultMessage"),
        });
        reset();
        return;
      }

      if (payload.errors) {
        const keyMap: Record<string, keyof ContactInquiryInput> = {
          name: "fullName",
          phone: "phone",
          email: "email",
          interested_service: "service",
          project_location: "projectLocation",
          message: "message",
          consent: "consent",
        };
        for (const [serverKey, messages] of Object.entries(payload.errors)) {
          const formKey = keyMap[serverKey];
          if (formKey && messages[0]) {
            setError(formKey, { type: "server", message: messages[0] });
          }
        }
      } else if (payload.fieldErrors) {
        for (const [key, msg] of Object.entries(payload.fieldErrors)) {
          if (key in values) {
            setError(key as keyof ContactInquiryInput, {
              type: "server",
              message: msg,
            });
          }
        }
      }

      setFeedback({
        status: "error",
        referenceCode,
        message: payload.message ?? tContactForm("deliveryError"),
      });
    } catch {
      setFeedback({
        status: "error",
        message: tContactForm("networkError"),
      });
    }
  };

  if (feedback?.status === "success") {
    return (
      <Card variant="elevated" padding="lg" className="space-y-6">
        <div role="status" className="flex items-start gap-4">
          <CheckCircle2
            className="mt-1 h-6 w-6 shrink-0 text-[var(--color-accent-ink)]"
            strokeWidth={1.5}
          />
          <div className="space-y-2">
            <p className="text-eyebrow text-[var(--color-accent-ink)]">
              {tContactForm("successEyebrow")}
            </p>
            <h2 className="text-h3 text-[var(--color-ink)]">
              {tContactForm("successHeading")}
            </h2>
            {feedback.referenceCode ? (
              <p className="font-mono text-sm font-semibold text-[var(--color-ink)]">
                {tForms("referencePrefix", { code: feedback.referenceCode })}
              </p>
            ) : null}
            <p className="text-sm text-[var(--color-muted-ink)]">
              {feedback.message}
            </p>
          </div>
        </div>

        <Button variant="outline" size="md" onClick={() => setFeedback(null)}>
          {tContactForm("sendAnother")}
        </Button>
      </Card>
    );
  }

  const fieldInputClass =
    "w-full border-b border-[var(--color-line)] bg-transparent py-3 text-base text-[var(--color-ink)] placeholder:text-[var(--color-muted-ink)]/70 transition-colors focus:border-[var(--color-terracotta)] focus:outline-none disabled:opacity-50";

  const quickPhone = zepContact.phones[0];
  const quickTelHref = buildSafeTelHref(quickPhone.tel) ?? `tel:${quickPhone.tel}`;
  const quickWhatsappHref =
    buildSafeWhatsAppHref(quickPhone.whatsappDigits) ?? quickPhone.whatsapp;

  return (
    <Card variant="elevated" padding="lg" className="space-y-7">
      <div className="flex flex-col justify-between gap-4 border border-[var(--color-marigold)]/45 bg-[var(--color-marigold-tint)] p-4 text-[#20211F] sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold">{tContactForm("quickBarTitle")}</p>
          <p className="text-xs text-[#464842]">{tContactForm("quickBarSubtitle")}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <Button
            href={quickWhatsappHref}
            external
            variant="whatsapp"
            size="sm"
            icon={<MessageCircle className="h-4 w-4" strokeWidth={1.8} />}
          >
            {tContactForm("quickWhatsapp")}
          </Button>
          <Button
            href={quickTelHref}
            variant="accent"
            size="sm"
            icon={<Phone className="h-4 w-4" strokeWidth={1.8} />}
          >
            {tContactForm("quickCall", { phone: quickPhone.display })}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
        {/* Anti-spam honeypot field hidden from legitimate users */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor="zep-website-url">{tForms("honeypotLabel")}</label>
          <input
            id="zep-website-url"
            name="website_url"
            type="text"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {feedback?.status === "error" ? (
          <div
            role="alert"
            className="flex items-start gap-3 border border-red-800/35 bg-red-950/5 p-4 text-sm text-red-900"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0"
              strokeWidth={1.5}
            />
            <div>
              <p>{feedback.message}</p>
              {feedback.referenceCode ? (
                <p className="mt-1 font-mono text-xs">
                  {tForms("existingReference", { code: feedback.referenceCode })}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          <div>
            <label
              htmlFor="zep-contact-fullname"
              className="text-eyebrow block text-[var(--color-muted-ink)]"
            >
              {tContactForm("nameLabel")}
            </label>
            <input
              id="zep-contact-fullname"
              type="text"
              autoComplete="name"
              disabled={isSubmitting}
              placeholder={tContactForm("namePlaceholder")}
              aria-invalid={Boolean(errors.fullName)}
              className={cn(fieldInputClass, errors.fullName && "border-red-700")}
              {...register("fullName")}
            />
            {errors.fullName ? (
              <p role="alert" className="mt-1.5 text-xs text-red-800">
                {errors.fullName.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="zep-contact-phone"
              className="text-eyebrow block text-[var(--color-muted-ink)]"
            >
              {tContactForm("phoneLabel")}
            </label>
            <input
              id="zep-contact-phone"
              type="tel"
              autoComplete="tel"
              disabled={isSubmitting}
              placeholder={tContactForm("phonePlaceholder")}
              aria-invalid={Boolean(errors.phone)}
              className={cn(fieldInputClass, errors.phone && "border-red-700")}
              {...register("phone")}
            />
            {errors.phone ? (
              <p role="alert" className="mt-1.5 text-xs text-red-800">
                {errors.phone.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          <div>
            <label
              htmlFor="zep-contact-email"
              className="text-eyebrow block text-[var(--color-muted-ink)]"
            >
              {tContactForm("emailLabel")}
            </label>
            <input
              id="zep-contact-email"
              type="email"
              autoComplete="email"
              disabled={isSubmitting}
              placeholder={tContactForm("emailPlaceholder")}
              aria-invalid={Boolean(errors.email)}
              className={cn(fieldInputClass, errors.email && "border-red-700")}
              {...register("email")}
            />
            {errors.email ? (
              <p role="alert" className="mt-1.5 text-xs text-red-800">
                {errors.email.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="zep-contact-location"
              className="text-eyebrow block text-[var(--color-muted-ink)]"
            >
              {tContactForm("locationLabel")}
            </label>
            <input
              id="zep-contact-location"
              type="text"
              disabled={isSubmitting}
              placeholder={tContactForm("locationPlaceholder")}
              aria-invalid={Boolean(errors.projectLocation)}
              className={cn(
                fieldInputClass,
                errors.projectLocation && "border-red-700"
              )}
              {...register("projectLocation")}
            />
            {errors.projectLocation ? (
              <p role="alert" className="mt-1.5 text-xs text-red-800">
                {errors.projectLocation.message}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="zep-contact-service"
            className="text-eyebrow block text-[var(--color-muted-ink)]"
          >
            {tContactForm("serviceLabel")}
          </label>
          <select
            id="zep-contact-service"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.service)}
            className={cn(fieldInputClass, errors.service && "border-red-700")}
            {...register("service")}
          >
            {serviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p role="alert" className="mt-1.5 text-xs text-red-800">
              {errors.service.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="zep-contact-message"
            className="text-eyebrow block text-[var(--color-muted-ink)]"
          >
            {tContactForm("messageLabel")}
          </label>
          <textarea
            id="zep-contact-message"
            rows={4}
            disabled={isSubmitting}
            placeholder={tContactForm("messagePlaceholder")}
            aria-invalid={Boolean(errors.message)}
            className={cn(
              fieldInputClass,
              "resize-y",
              errors.message && "border-red-700"
            )}
            {...register("message")}
          />
          {errors.message ? (
            <p role="alert" className="mt-1.5 text-xs text-red-800">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-[var(--color-muted-ink)]">
            <input
              type="checkbox"
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.consent)}
              className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-ink)]"
              {...register("consent")}
            />
            <span>
              {tContactForm("consentLabel", { companyName: resolvedCompanyName })}
            </span>
          </label>
          {errors.consent ? (
            <p role="alert" className="mt-1.5 text-xs text-red-800">
              {errors.consent.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-line)] pt-5">
          {contactEmail && !isPlaceholderValue(contactEmail) ? (
            <p className="text-xs text-[var(--color-muted-ink)]">
              {tContactForm("directCorrespondence", { email: contactEmail })}
            </p>
          ) : (
            <p className="text-xs text-[var(--color-muted-ink)]">
              {tContactForm("whatsappFooter")}{" "}
              {zepContact.phones.map((entry, idx) => (
                <span key={entry.display}>
                  {idx > 0 ? " / " : ""}
                  <a
                    href={entry.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--color-ink)] underline underline-offset-4 hover:text-[var(--color-accent-ink)]"
                  >
                    {entry.display}
                  </a>
                </span>
              ))}
            </p>
          )}
          <Button
            type="submit"
            variant="accent"
            size="lg"
            disabled={isSubmitting}
            icon={
              isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
              ) : (
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              )
            }
          >
            {isSubmitting ? tForms("submitting") : tContactForm("submit")}
          </Button>
        </div>
      </form>
    </Card>
  );
}
