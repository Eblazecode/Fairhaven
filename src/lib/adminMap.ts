export const routeToResource: Record<string, { api: string; label: string; titleField: string; summaryField?: string; richField?: string; imageField?: string }> = {
  hero: { api: "hero", label: "Hero Slider", titleField: "title", summaryField: "subtitle", imageField: "imageUrl" },
  services: { api: "services", label: "Services", titleField: "title", summaryField: "summary", richField: "description", imageField: "heroImage" },
  certifications: { api: "certifications", label: "Certifications", titleField: "name", summaryField: "category", richField: "description", imageField: "imageUrl" },
  partners: { api: "partners", label: "Trusted Partners", titleField: "name", summaryField: "description", imageField: "logoUrl" },
  projects: { api: "projects", label: "Projects", titleField: "title", summaryField: "summary", richField: "content", imageField: "coverImage" },
  events: { api: "events", label: "Events", titleField: "title", summaryField: "summary", richField: "content", imageField: "coverImage" },
  blog: { api: "posts", label: "Blog", titleField: "title", summaryField: "summary", richField: "content", imageField: "coverImage" },
  gallery: { api: "gallery", label: "Gallery", titleField: "title", imageField: "url" },
  faq: { api: "faqs", label: "FAQ", titleField: "question", richField: "answer" },
  media: { api: "media", label: "Media Library", titleField: "alt", imageField: "url" }
};

export const adminNav = Object.entries(routeToResource).map(([route, value]) => ({ route, ...value }));
