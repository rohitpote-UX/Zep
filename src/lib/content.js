import { SITE_CONTENT } from "@/data/site-content";
import { isPlaceholderValue } from "@/lib/utils";

/**
 * Read access to the website content in src/data.
 * Visitors must never see editorial tokens such as "[CONFIRM WITH CLIENT]", so
 * placeholder fields are blanked here and the UI hides them until the client
 * supplies the real value.
 */
function publicText(value) {
  return value && !isPlaceholderValue(value) ? value : "";
}

function toPublicProject(project) {
  return {
    ...project,
    location: publicText(project.location),
    year: publicText(project.year),
    areaLabel: publicText(project.areaLabel),
    specifications: Object.fromEntries(
      Object.entries(project.specifications ?? {}).map(([key, value]) => [
        key,
        publicText(value),
      ]),
    ),
  };
}

function toPublicCompany(company) {
  const { location, contact } = company;
  return {
    ...company,
    registrationNumber: publicText(company.registrationNumber),
    location: {
      ...location,
      city: publicText(location.city),
      addressLine1: publicText(location.addressLine1),
      addressLine2: publicText(location.addressLine2),
      postalCode: publicText(location.postalCode),
      mapEmbedUrl: publicText(location.mapEmbedUrl),
      mapExternalUrl: publicText(location.mapExternalUrl),
    },
    contact: {
      ...contact,
      email: publicText(contact.email),
      studioHours: publicText(contact.studioHours),
    },
    socials: company.socials.filter(
      (social) => !isPlaceholderValue(social.href),
    ),
  };
}

const company = toPublicCompany(SITE_CONTENT.company);
const projects = SITE_CONTENT.projects.map(toPublicProject);
const featuredProjects = projects.filter((project) => project.featured);
const testimonials = SITE_CONTENT.testimonials.filter((t) => t.approved);
const achievements = SITE_CONTENT.achievements.filter((a) => a.verified);
const certifications = SITE_CONTENT.certifications.filter((c) => c.verified);
const blogPosts = SITE_CONTENT.blogArticles.filter((post) => post.approved);
const openings = SITE_CONTENT.careers.openings.filter((job) => job.active);

export const getCompany = () => company;
export const getProjects = () => projects;
export const getFeaturedProjects = () => featuredProjects;
export const getProjectCategories = () => SITE_CONTENT.projectCategories;
export const getServices = () => SITE_CONTENT.services;
export const getTeam = () => SITE_CONTENT.team;
export const getTestimonials = () => testimonials;
export const getAchievements = () => achievements;
export const getGallery = () => SITE_CONTENT.gallery;
export const getBlogPosts = () => blogPosts;
export const getStrengths = () => SITE_CONTENT.strengths;
export const getCertifications = () => certifications;

export function getProjectDetail(slug) {
  const project = projects.find((item) => item.slug === slug) ?? null;
  const related = project
    ? projects.filter((item) => project.relatedSlugs.includes(item.slug))
    : [];
  return { project, related };
}

export function getBlogDetail(slug) {
  const article = blogPosts.find((item) => item.slug === slug) ?? null;
  const related = article
    ? blogPosts.filter((item) => article.relatedSlugs.includes(item.slug))
    : [];
  return { article, related };
}

export function getCareers() {
  return {
    openings,
    speculativeEnabled: SITE_CONTENT.careers.speculativeApplicationsApproved,
  };
}
