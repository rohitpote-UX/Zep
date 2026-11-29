import { zepContact } from "@/data/zep";
import { getSiteBaseUrl } from "@/lib/api/endpoints";
import type { BlogArticle, CompanyConfig, ProjectDetail } from "@/lib/api/types";
import { isPlaceholderValue } from "@/lib/utils";

export function buildOrganizationSchema(company: CompanyConfig | null) {
  const siteUrl = getSiteBaseUrl();
  const name = company?.name ?? "ZEP Construction";
  const sameAs = (company?.socials ?? [])
    .map((s) => s.href)
    .filter((href) => href.startsWith("http") && !isPlaceholderValue(href));

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name,
    url: siteUrl,
    ...(company?.description && !isPlaceholderValue(company.description)
      ? { description: company.description }
      : {}),
    ...(company?.logo?.primarySvg
      ? { logo: `${siteUrl}${company.logo.primarySvg}` }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/**
 * Emits schema.org GeneralContractor JSON-LD containing strictly verified contact
 * numbers (+917057897434, +919763799777) and Maharashtra region without invented
 * street addresses, postal codes, coordinates, ratings, or unverified claims.
 */
export function buildConstructionBusinessSchema(company: CompanyConfig | null) {
  const siteUrl = getSiteBaseUrl();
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
      !isPlaceholderValue(company.location.addressLine1)
  );
  const hasLocality = Boolean(
    company?.location.city && !isPlaceholderValue(company.location.city)
  );
  const hasPostal = Boolean(
    company?.location.postalCode &&
      !isPlaceholderValue(company.location.postalCode)
  );

  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${siteUrl}/#contractor`,
    name,
    url: siteUrl,
    ...(company?.logo?.primarySvg
      ? { logo: `${siteUrl}${company.logo.primarySvg}` }
      : {}),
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

export function buildWebSiteSchema(company: CompanyConfig | null) {
  const siteUrl = getSiteBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: company?.name ?? "ZEP Construction",
    url: siteUrl,
  };
}

export function buildBreadcrumbSchema(
  items: ReadonlyArray<{ readonly name: string; readonly path: string }>
) {
  const siteUrl = getSiteBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildArticleSchema(
  article: BlogArticle,
  company: CompanyConfig | null
) {
  const siteUrl = getSiteBaseUrl();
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
    mainEntityOfPage: `${siteUrl}/blog/${article.slug}`,
  };
}

export function buildProjectSchema(
  project: ProjectDetail,
  company: CompanyConfig | null
) {
  if (!project.isVerifiedCompanyProject) {
    return null;
  }

  const siteUrl = getSiteBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${siteUrl}/projects/${project.slug}`,
    creator: {
      "@type": "Organization",
      name: company?.name ?? "ZEP Construction",
    },
    ...(project.location && !isPlaceholderValue(project.location)
      ? { locationCreated: project.location }
      : {}),
  };
}
