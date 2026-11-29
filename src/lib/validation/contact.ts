import { z } from "zod";

export interface ContactValidationMessages {
  readonly nameMin: string;
  readonly phoneMin: string;
  readonly phoneMax: string;
  readonly emailInvalid: string;
  readonly serviceRequired: string;
  readonly locationMin: string;
  readonly messageMin: string;
  readonly consentRequired: string;
}

export const DEFAULT_CONTACT_VALIDATION_MESSAGES: ContactValidationMessages = {
  nameMin: "Please provide your full name (at least 2 characters).",
  phoneMin: "Please enter a valid contact phone number.",
  phoneMax: "Phone number is too long.",
  emailInvalid: "Please enter a valid email address.",
  serviceRequired: "Please select an interested service.",
  locationMin: "Please indicate the city or site location.",
  messageMin: "Please share at least 20 characters describing your scope.",
  consentRequired: "Please confirm consent so our team may respond to your inquiry.",
};

export function createContactInquirySchema(
  messages: ContactValidationMessages = DEFAULT_CONTACT_VALIDATION_MESSAGES
) {
  return z.object({
    fullName: z.string().trim().min(2, messages.nameMin),
    phone: z
      .string()
      .trim()
      .min(7, messages.phoneMin)
      .max(30, messages.phoneMax),
    email: z.string().trim().email(messages.emailInvalid),
    service: z.string().trim().min(1, messages.serviceRequired),
    projectLocation: z.string().trim().min(2, messages.locationMin),
    message: z.string().trim().min(20, messages.messageMin),
    consent: z.literal(true, {
      message: messages.consentRequired,
    }),
  });
}

export const contactInquirySchema = createContactInquirySchema();

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
