"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { API_ENDPOINTS, getApiBaseUrl } from "@/lib/api/endpoints";
import type { JobOpening } from "@/lib/api/types";
import { Button, Card } from "@/components/ui";

export interface CareerApplicationFormProps {
  readonly openings: readonly JobOpening[];
  readonly selectedOpeningId?: string;
}

export function CareerApplicationForm({
  openings,
  selectedOpeningId,
}: CareerApplicationFormProps) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const tForms = useTranslations("forms");
  const tCareersForm = useTranslations("forms.careers");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    const apiBase = getApiBaseUrl();
    if (!apiBase) {
      setErrorMsg(tCareersForm("notConfigured"));
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const file = formData.get("resume");
    if (!(file instanceof File) || file.size === 0) {
      setErrorMsg(tCareersForm("resumeRequired"));
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(
        `${apiBase}${API_ENDPOINTS.careerApplications}`,
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        }
      );

      const payload = (await response.json()) as {
        message?: string;
        data?: { reference_code?: string };
      };

      if (response.ok && payload.data?.reference_code) {
        setSuccessRef(payload.data.reference_code);
        form.reset();
      } else {
        setErrorMsg(payload.message ?? tCareersForm("submitError"));
      }
    } catch {
      setErrorMsg(tCareersForm("networkError"));
    } finally {
      setSubmitting(false);
    }
  };

  if (successRef) {
    return (
      <Card variant="elevated" padding="lg" className="space-y-4">
        <div role="status" className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-accent-ink)]"
            strokeWidth={1.5}
          />
          <div>
            <p className="text-eyebrow text-[var(--color-accent-ink)]">
              {tCareersForm("successEyebrow")}
            </p>
            <h3 className="text-h3 mt-1 text-[var(--color-ink)]">
              {tForms("referencePrefix", { code: successRef })}
            </h3>
            <p className="mt-2 text-sm text-[var(--color-muted-ink)]">
              {tCareersForm("successBody")}
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="md"
          onClick={() => setSuccessRef(null)}
        >
          {tCareersForm("submitAnother")}
        </Button>
      </Card>
    );
  }

  const inputClass =
    "w-full border-b border-[var(--color-line)] bg-transparent py-3 text-base text-[var(--color-ink)] focus:border-[var(--color-ink)] focus:outline-none";

  return (
    <Card variant="elevated" padding="lg">
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        encType="multipart/form-data"
        className="space-y-6"
      >
        <input
          type="text"
          name="website_url"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        {errorMsg ? (
          <div
            role="alert"
            className="flex items-start gap-3 border border-red-800/35 bg-red-950/5 p-4 text-sm text-red-900"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.5} />
            <p>{errorMsg}</p>
          </div>
        ) : null}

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

        {openings.length > 0 ? (
          <input
            type="hidden"
            name="job_opening_id"
            value={selectedOpeningId ?? openings[0]?.id ?? ""}
          />
        ) : null}

        <div>
          <label
            htmlFor="zep-app-resume"
            className="text-eyebrow mb-2 block text-[var(--color-muted-ink)]"
          >
            {tCareersForm("resumeLabel")}
          </label>
          <input
            id="zep-app-resume"
            name="resume"
            type="file"
            required
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="block w-full border border-[var(--color-line)] bg-[var(--color-paper)] p-3 text-sm text-[var(--color-ink)]"
          />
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

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          icon={
            submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
            ) : (
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            )
          }
        >
          {submitting ? tForms("uploading") : tCareersForm("submit")}
        </Button>
      </form>
    </Card>
  );
}
