import type { GraphSchemaOptions, ProjectItem } from "../types";

export const getPersonSchema = (siteUrl: string) => ({
  "@type": "Person",
  "@id": new URL("/#person", siteUrl).href,
  "name": "Chhatresh Khatri",
  "url": siteUrl,
  "image": "https://cdn.chhatreshkhatri.com/images/ChhatreshKhatri.webp",
  "jobTitle": "Full-Stack Software Engineer & AI Product Builder",
  "worksFor": {
    "@type": "Organization",
    "name": "LTM Limited",
    "url": "https://www.ltm.com"
  },
  "description": "Full-Stack Software Engineer specializing in high-performance web applications (Next.js, React, TypeScript), resilient backend systems (Java, Node.js, SQL, Cloudflare), and intelligent AI product engineering.",
  "knowsAbout": [
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "SQL Server",
    "Astro",
    "Tailwind CSS",
    "Redux Toolkit",
    "HTML5",
    "CSS3",
    "Java",
    "MySQL",
    "MongoDB",
    "Git",
    "GitHub",
    "GitHub Actions",
    "Cloudflare",
    "Google Cloud (GCP)",
    "Azure",
    "Alibaba Cloud",
    "Agentic AI",
    "Full Stack Development",
    "Software Engineering"
  ],
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "name": "AWS Certified AI Practitioner",
      "credentialCategory": "Certification",
      "recognizedBy": {
        "@type": "Organization",
        "name": "Amazon Web Services Training and Certification"
      },
      "url": "https://www.credly.com/badges/fbdb1e51-753b-4e35-ac6a-c2898e868ff8"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "name": "Microsoft Certified: Azure AI Fundamentals",
      "credentialCategory": "Certification",
      "recognizedBy": {
        "@type": "Organization",
        "name": "Microsoft Training and Certification"
      },
      "url": "https://learn.microsoft.com/en-us/users/chhatreshkhatri-5518/credentials/50779a82dd8cd466"
    }
  ],
  "sameAs": [
    "https://github.com/ChhatreshKhatri",
    "https://www.linkedin.com/in/chhatreshkhatri",
    "https://x.com/chhatreshkhatri",
    "https://www.instagram.com/chhatreshkhatri/",
    "https://www.facebook.com/chhatreshkhatri/",
    "https://www.youtube.com/@chhatreshkhatri",
    "https://leetcode.com/u/chhatreshkhatri/",
    "https://www.geeksforgeeks.org/profile/chhatreshkhatri",
    "https://www.credly.com/badges/fbdb1e51-753b-4e35-ac6a-c2898e868ff8",
    "https://learn.microsoft.com/en-us/users/chhatreshkhatri-5518/credentials/50779a82dd8cd466"
  ]
});

export const getWebsiteSchema = (siteUrl: string) => ({
  "@type": "WebSite",
  "@id": new URL("/#website", siteUrl).href,
  "name": "Chhatresh Khatri",
  "url": siteUrl,
  "inLanguage": "en"
});

export const getProjectsItemListSchema = (
  projects: ProjectItem[],
  canonicalURL: string,
  personId: string
) => ({
  "@type": "ItemList",
  "@id": `${canonicalURL}#projects`,
  "name": "Projects Showcase",
  "numberOfItems": projects.length,
  "itemListElement": projects.map((project, index) => {
    const slug = project.heading
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const liveUrl = project.links?.find(
      (l) =>
        l.type.toLowerCase().includes("live") ||
        l.type.toLowerCase().includes("blog")
    )?.url;
    const codeRepo = project.links?.find((l) =>
      l.type.toLowerCase().includes("github")
    )?.url;

    return {
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "SoftwareApplication",
        "@id": `${canonicalURL}#${slug}`,
        "name": project.heading,
        "headline": project.subHeading,
        "description": project.description,
        "image": project.image,
        "url": `${canonicalURL}#${slug}`,
        "applicationCategory": "WebApplication",
        "operatingSystem": "Web",
        "author": { "@id": personId },
        ...(liveUrl ? { "sameAs": liveUrl } : {}),
        ...(codeRepo ? { "codeRepository": codeRepo } : {}),
        ...(project.tags && project.tags.length > 0
          ? { "keywords": project.tags.map((t) => t.name).join(", ") }
          : {}),
      },
    };
  }),
});

export const generateGraphSchema = (options: GraphSchemaOptions) => {
  const { siteUrl, canonicalURL, schemaType, title, description, projects } = options;
  const websiteId = new URL("/#website", siteUrl).href;
  const personId = new URL("/#person", siteUrl).href;
  const isProfilePage = schemaType === "ProfilePage";
  const isHomepage = canonicalURL === new URL("/", siteUrl).href;
  const hasProjects = Array.isArray(projects) && projects.length > 0;
  const person = getPersonSchema(siteUrl);
  const website = getWebsiteSchema(siteUrl);

  const graph: Record<string, unknown>[] = [website];

  if (isProfilePage || isHomepage || hasProjects) {
    graph.push(person);
  }

  const page: Record<string, unknown> = {
    "@type": isProfilePage ? "ProfilePage" : hasProjects ? "CollectionPage" : "WebPage",
    "@id": `${canonicalURL}#webpage`,
    "url": canonicalURL,
    "name": title,
    "description": description,
    "isPartOf": { "@id": websiteId }
  };

  if (isProfilePage) {
    page.mainEntity = { "@id": personId };
  } else if (hasProjects && projects) {
    const itemList = getProjectsItemListSchema(projects, canonicalURL, personId);
    graph.push(itemList);
    page.mainEntity = { "@id": `${canonicalURL}#projects` };
  } else if (isHomepage) {
    page.about = { "@id": personId };
  }

  graph.push(page);

  return {
    "@context": "https://schema.org",
    "@graph": graph
  };
};
