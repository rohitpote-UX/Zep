import { zepContact, zepMission, zepSampleContent } from "@/data/zep";
import type { CompanyConfig } from "@/lib/api/types";

export const COMPANY_CONFIG: CompanyConfig = {
  name: "ZEP Construction",
  shortName: "ZEP",
  tagline: zepMission.en,
  // [SAMPLE] Replace with company-approved profile copy.
  description: zepSampleContent.about.descriptionEn,
  industry: "Construction and Real Estate",
  targetAudience: "Private residential and commercial clients across Maharashtra, India",
  primaryConversion: zepSampleContent.hero.primaryCtaEn,
  primaryCtaLabel: zepSampleContent.hero.primaryCtaEn,
  foundedYear: "[ZEP_ESTABLISHED_YEAR]",
  registrationNumber: "[ZEP_REGISTRATION_NO]",
  logo: {
    primarySvg: "/logo/zep-wordmark.svg",
    markSvg: "/logo/zep-mark.svg",
    alt: "ZEP Construction monogram and wordmark",
    customAssetToken: "[ZEP_LOGO]",
  },
  location: {
    city: zepContact.city,
    country: zepContact.country,
    addressLine1: zepContact.address,
    addressLine2: "",
    postalCode: "",
    mapEmbedUrl: "[ZEP_GOOGLE_MAPS_EMBED_URL]",
    mapExternalUrl: "[ZEP_GOOGLE_MAPS_URL]",
  },
  contact: {
    phoneDisplay: zepContact.phones[0].display,
    phoneRaw: zepContact.phones[0].tel,
    whatsappDisplay: zepContact.phones[0].display,
    whatsappNumber: zepContact.phones[0].whatsappDigits,
    phones: zepContact.phones,
    email: zepContact.email,
    studioHours: "",
  },
  socials: [
    {
      label: "Instagram",
      href: "[ZEP_SOCIAL_INSTAGRAM_URL]",
      handle: "[ZEP_SOCIAL_INSTAGRAM_HANDLE]",
    },
    {
      label: "LinkedIn",
      href: "[ZEP_SOCIAL_LINKEDIN_URL]",
      handle: "[ZEP_SOCIAL_LINKEDIN_HANDLE]",
    },
  ],
  newsletter: {
    approved: false,
    endpointConfigured: false,
  },
};
