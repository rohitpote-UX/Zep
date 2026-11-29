import { zepServices } from "@/data/zep";
import type { ServiceDetail, ServiceItem } from "@/lib/api/types";

export const MOCK_SERVICE_DETAILS: readonly ServiceDetail[] = zepServices.map(
  (service) => ({
    id: service.id,
    slug: service.slug,
    code: service.code,
    eyebrow: service.eyebrowEn,
    eyebrowMr: service.eyebrowMr,
    title: service.titleEn,
    titleEn: service.titleEn,
    titleMr: service.titleMr,
    // [SAMPLE] Replace with company-approved descriptions.
    summary: service.descriptionEn,
    descriptionEn: service.descriptionEn,
    descriptionMr: service.descriptionMr,
    overview: service.overviewEn,
    overviewMr: service.overviewMr,
    deliverables: service.deliverablesEn,
    deliverablesMr: service.deliverablesMr,
    image: {
      ...service.image,
      alt: `${service.titleEn} — ZEP Construction`,
    },
    relatedProjectSlugs: [],
    faqs: [
      {
        id: service.faqId,
        question: service.faqQuestionEn,
        answer: service.faqAnswerEn,
      },
    ],
    faqsMr: [
      {
        id: service.faqId,
        question: service.faqQuestionMr,
        answer: service.faqAnswerMr,
      },
    ],
    sortOrder: service.sortOrder,
  })
);

export const MOCK_SERVICES: readonly ServiceItem[] = MOCK_SERVICE_DETAILS;
