import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "use-intl";
import { useForm } from "react-hook-form";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useSearchParams } from "react-router";
import { ZEP_SERVICE_SLUGS } from "@/i18n/mappings";
import { zepContact, zepServices } from "@/data/zep";
import { createContactInquirySchema } from "@/lib/validation/contact";
import {
  buildSafeTelHref,
  buildSafeWhatsAppHref,
  cn,
  isPlaceholderValue,
} from "@/lib/utils";
import { Button, Card } from "@/components/ui";

export function ContactInquiryForm({ services, contactEmail, companyName }) {
  const locale = useLocale();
  const [searchParams] = useSearchParams();

  const tForms = useTranslations("forms");
  const tContactForm = useTranslations("forms.contact");
  const tValidation = useTranslations("forms.validation");
  const tServices = useTranslations("services");
  const tCommon = useTranslations("common");
  const tContact = useTranslations("contact");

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
    [tValidation],
  );

  const zodContactResolver = async (values) => {
    const parsed = localizedSchema.safeParse(values);
    if (parsed.success) {
      return { values: parsed.data, errors: {} };
    }

    const fieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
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
    (s) => s.slug === initialServiceParam || s.title === initialServiceParam,
  );

  const serviceOptions =
    services.length > 0
      ? services.map((s) => ({
          value: s.title,
          label: ZEP_SERVICE_SLUGS.has(s.slug)
            ? tServices(`items.${s.slug}.title`)
            : locale === "mr" && s.titleMr
              ? s.titleMr
              : s.title,
        }))
      : zepServices.map((s) => ({
          value: s.titleEn,
          label: tServices(`items.${s.slug}.title`),
        }));

  const [sentUrl, setSentUrl] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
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

  // The site has no server, so the inquiry is handed over as a ready-to-send
  // WhatsApp message. It is delivered once the visitor presses send there.
  const onSubmit = (values) => {
    const url = buildSafeWhatsAppHref(
      zepContact.phones[0].whatsappDigits,
      [
        tContact("whatsappPrefill", { brandName: resolvedCompanyName }),
        "",
        `${tContactForm("nameLabel")}: ${values.fullName}`,
        `${tContactForm("phoneLabel")}: ${values.phone}`,
        `${tContactForm("emailLabel")}: ${values.email}`,
        `${tContactForm("locationLabel")}: ${values.projectLocation}`,
        `${tContactForm("serviceLabel")}: ${values.service}`,
        "",
        values.message,
      ].join("\n"),
    );
    window.open(url, "_blank", "noopener");
    setSentUrl(url);
  };

  if (sentUrl) {
    return (
      <Card variant="elevated" padding="lg" className="space-y-6">
        <div role="status" className="flex items-start gap-4">
          <CheckCircle2
            className="mt-1 h-6 w-6 shrink-0 text-[var(--color-accent-ink)]"
            strokeWidth={1.5}
          />
          <div className="space-y-2">
            <p className="text-eyebrow text-[var(--color-accent-ink)]">
              {tContactForm("handoffEyebrow")}
            </p>
            <h2 className="text-h3 text-[var(--color-ink)]">
              {tContactForm("handoffHeading")}
            </h2>
            <p className="text-sm text-[var(--color-muted-ink)]">
              {tContactForm("handoffBody")}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            href={sentUrl}
            external
            variant="whatsapp"
            size="md"
            icon={<MessageCircle className="h-4 w-4" strokeWidth={1.8} />}
          >
            {tContactForm("openWhatsapp")}
          </Button>
          <Button
            variant="outline"
            size="md"
            onClick={() => {
              reset();
              setSentUrl(null);
            }}
          >
            {tContactForm("sendAnother")}
          </Button>
        </div>
      </Card>
    );
  }

  const fieldInputClass =
    "w-full border-b border-[var(--color-line)] bg-transparent py-3 text-base text-[var(--color-ink)] placeholder:text-[var(--color-muted-ink)]/70 transition-colors focus:border-[var(--color-terracotta)] focus:outline-none disabled:opacity-50";

  const quickPhone = zepContact.phones[0];
  const quickTelHref =
    buildSafeTelHref(quickPhone.tel) ?? `tel:${quickPhone.tel}`;
  const quickWhatsappHref =
    buildSafeWhatsAppHref(quickPhone.whatsappDigits) ?? quickPhone.whatsapp;

  return (
    <Card variant="elevated" padding="lg" className="space-y-7">
      <div className="flex flex-col justify-between gap-4 border border-[var(--color-marigold)]/45 bg-[var(--color-marigold-tint)] p-4 text-[#20211F] sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold">
            {tContactForm("quickBarTitle")}
          </p>
          <p className="text-xs text-[#464842]">
            {tContactForm("quickBarSubtitle")}
          </p>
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
              className={cn(
                fieldInputClass,
                errors.fullName && "border-red-700",
              )}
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
                errors.projectLocation && "border-red-700",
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
              errors.message && "border-red-700",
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
              {tContactForm("consentLabel", {
                companyName: resolvedCompanyName,
              })}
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
