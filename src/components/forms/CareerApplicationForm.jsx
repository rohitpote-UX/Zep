import { useState } from "react";
import { useTranslations } from "use-intl";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { zepContact } from "@/data/zep";
import { buildSafeWhatsAppHref } from "@/lib/utils";
import { Button, Card } from "@/components/ui";

export function CareerApplicationForm({ openings, selectedOpeningId }) {
  const [sentUrl, setSentUrl] = useState(null);

  const tCareersForm = useTranslations("forms.careers");

  // The site has no server, so the application is handed over as a ready-to-send
  // WhatsApp message and the resume is attached in that chat.
  const handleSubmit = (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const url = buildSafeWhatsAppHref(
      zepContact.phones[0].whatsappDigits,
      [
        `${tCareersForm("positionLabel")}: ${values.position}`,
        `${tCareersForm("nameLabel")}: ${values.applicant_name}`,
        `${tCareersForm("phoneLabel")}: ${values.phone}`,
        `${tCareersForm("emailLabel")}: ${values.email}`,
        ...(values.message ? ["", values.message] : []),
      ].join("\n"),
    );
    window.open(url, "_blank", "noopener");
    setSentUrl(url);
  };

  if (sentUrl) {
    return (
      <Card variant="elevated" padding="lg" className="space-y-4">
        <div role="status" className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-accent-ink)]"
            strokeWidth={1.5}
          />
          <div>
            <p className="text-eyebrow text-[var(--color-accent-ink)]">
              {tCareersForm("handoffEyebrow")}
            </p>
            <h3 className="text-h3 mt-1 text-[var(--color-ink)]">
              {tCareersForm("handoffHeading")}
            </h3>
            <p className="mt-2 text-sm text-[var(--color-muted-ink)]">
              {tCareersForm("handoffBody")}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={sentUrl} external variant="whatsapp" size="md">
            {tCareersForm("openWhatsapp")}
          </Button>
          <Button variant="outline" size="md" onClick={() => setSentUrl(null)}>
            {tCareersForm("submitAnother")}
          </Button>
        </div>
      </Card>
    );
  }

  const inputClass =
    "w-full border-b border-[var(--color-line)] bg-transparent py-3 text-base text-[var(--color-ink)] focus:border-[var(--color-ink)] focus:outline-none";

  return (
    <Card variant="elevated" padding="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="zep-app-name"
              className="text-eyebrow block text-[var(--color-muted-ink)]"
            >
              {tCareersForm("nameLabel")}
            </label>
            <input
              id="zep-app-name"
              name="applicant_name"
              type="text"
              required
              minLength={2}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="zep-app-email"
              className="text-eyebrow block text-[var(--color-muted-ink)]"
            >
              {tCareersForm("emailLabel")}
            </label>
            <input
              id="zep-app-email"
              name="email"
              type="email"
              required
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="zep-app-phone"
              className="text-eyebrow block text-[var(--color-muted-ink)]"
            >
              {tCareersForm("phoneLabel")}
            </label>
            <input
              id="zep-app-phone"
              name="phone"
              type="tel"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="zep-app-position"
              className="text-eyebrow block text-[var(--color-muted-ink)]"
            >
              {tCareersForm("positionLabel")}
            </label>
            {openings.length > 0 ? (
              <select
                id="zep-app-position"
                name="position"
                defaultValue={
                  openings.find((o) => o.id === selectedOpeningId)?.title ??
                  openings[0]?.title
                }
                className={inputClass}
              >
                {openings.map((job) => (
                  <option key={job.id} value={job.title}>
                    {job.title}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id="zep-app-position"
                name="position"
                type="text"
                required
                placeholder={tCareersForm("positionPlaceholder")}
                className={inputClass}
              />
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="zep-app-message"
            className="text-eyebrow block text-[var(--color-muted-ink)]"
          >
            {tCareersForm("coverNoteLabel")}
          </label>
          <textarea
            id="zep-app-message"
            name="message"
            rows={3}
            className={inputClass}
          />
        </div>

        <p className="text-sm text-[var(--color-muted-ink)]">
          {tCareersForm("resumeNote")}
        </p>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
        >
          {tCareersForm("submit")}
        </Button>
      </form>
    </Card>
  );
}
