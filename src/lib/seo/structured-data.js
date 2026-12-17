import { zepContact } from "@/data/zep";
import { SITE_URL } from "@/lib/constants";
import { localizePath } from "@/lib/seo/metadata";
import { isPlaceholderValue } from "@/lib/utils";

export function buildOrganizationSchema(company) {
  const name = company?.name ?? "ZEP Construction";
  const sameAs = (company?.socials ?? [])
    .map((s) => s.href)
    .filter((href) => href.startsWith("http") && !isPlaceholderValue(href));

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name,
    url: SITE_URL,
    ...(company?.description && !isPlaceholderValue(company.description)
      ? { description: company.description }
      : {}),
    ...(company?.logo?.primarySvg
      ? { logo: `${SITE_URL}${company.logo.primarySvg}` }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/** Where ZEP takes on work. This is a service area, not an office address. */
const SERVICE_AREA = {
  "@type": "City",
  name: "Karad",
  alternateName: "कराड",
  containedInPlace: {
    "@type": "AdministrativeArea",
    name: "Satara District, Maharashtra, India",
  },
};

/**
 * Emits schema.org GeneralContractor JSON-LD containing strictly verified contact
 * numbers (+917057897434, +919763799777) and Maharashtra region without invented
 * street addresses, postal codes, coordinates, ratings, or unverified claims.
 */
export function buildConstructionBusinessSchema(company) {
  const name = company?.name ?? "ZEP Construction";
  const sameAs = (company?.socials ?? [])
    .map((s) => s.href)
    .filter((href) => href.startsWith("http") && !isPlaceholderValue(href));

  const apiPhones = (company?.contact.phones ?? [])
    .map((p) => p.tel)
    .filter((tel) => !isPlaceholderValue(tel));
  const telephones =
    apiPhones.length > 0
      ? apiPhones
      : zepContact.phones.map((entry) => entry.tel);

  const hasStreet = Boolean(
    company?.location.addressLine1 &&
    !isPlaceholderValue(company.location.addressLine1),
  );
  const hasLocality = Boolean(
    company?.location.city && !isPlaceholderValue(company.location.city),
  );
  const hasPostal = Boolean(
    company?.location.postalCode &&
    !isPlaceholderValue(company.location.postalCode),
  );

  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${SITE_URL}/#contractor`,
    name,
    url: SITE_URL,
    ...(company?.logo?.primarySvg
      ? { logo: `${SITE_URL}${company.logo.primarySvg}` }
      : {}),
    image: `${SITE_URL}/images/og-zep-construction.jpg`,
    areaServed: SERVICE_AREA,
    knowsLanguage: ["mr", "en"],
    telephone: telephones.length === 1 ? telephones[0] : telephones,
    address: {
      "@type": "PostalAddress",
      ...(hasStreet ? { streetAddress: company?.location.addressLine1 } : {}),
      ...(hasLocality ? { addressLocality: company?.location.city } : {}),
      addressRegion: "Maharashtra",
      addressCountry: "IN",
      ...(hasPostal ? { postalCode: company?.location.postalCode } : {}),
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema(company) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: company?.name ?? "ZEP Construction",
    url: SITE_URL,
    inLanguage: ["mr", "en"],
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildArticleSchema(article, company, locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Person",
      name: article.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: company?.name ?? "ZEP Construction",
    },
    mainEntityOfPage: `${SITE_URL}${localizePath(`/blog/${article.slug}`, locale)}`,
  };
}

export function buildProjectSchema(project, company, locale) {
  if (!project.isVerifiedCompanyProject) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${SITE_URL}${localizePath(`/projects/${project.slug}`, locale)}`,
    creator: {
      "@type": "Organization",
      name: company?.name ?? "ZEP Construction",
    },
    ...(project.location && !isPlaceholderValue(project.location)
      ? { locationCreated: project.location }
      : {}),
  };
}

export function buildFaqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function buildServiceListSchema(services) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map(({ name, description }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name,
        description,
        provider: { "@id": `${SITE_URL}/#contractor` },
        areaServed: SERVICE_AREA,
      },
    })),
  };
}
