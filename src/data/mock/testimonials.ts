import type { TestimonialItem } from "@/lib/api/types";

/**
 * Only testimonials with approved: true are rendered as client endorsements.
 * Populate with verified [ZEP_TESTIMONIALS] quotes before setting approved: true.
 */
export const MOCK_TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: "zep-test-01",
    quote:
      "Awaiting client-approved endorsement copy from [ZEP_TESTIMONIALS].",
    author: "[ZEP_CLIENT_NAME_01]",
    role: "[ZEP_CLIENT_DESIGNATION_01]",
    projectName: "[ZEP_RELATED_PROJECT_01]",
    approved: false,
  },
];
