export const adminResources = [
  { key: "hero", label: "Hero Slides", titleField: "title" },
  { key: "services", label: "Services", titleField: "title" },
  { key: "certifications", label: "Certifications", titleField: "name" },
  { key: "partners", label: "Trusted Partners", titleField: "name" },
  { key: "projects", label: "Projects", titleField: "title" },
  { key: "events", label: "Events", titleField: "title" },
  { key: "posts", label: "Blog", titleField: "title" },
  { key: "gallery", label: "Gallery", titleField: "title" },
  { key: "faqs", label: "FAQ", titleField: "question" },
  { key: "media", label: "Media Library", titleField: "alt" }
];

export const resourceByKey = Object.fromEntries(adminResources.map((item) => [item.key, item]));

export const publicPages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/certifications", label: "Certifications" },
  { href: "/partners", label: "Partners" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];
