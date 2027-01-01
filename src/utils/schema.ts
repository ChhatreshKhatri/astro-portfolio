import type { AchievementItem, GraphSchemaOptions, ProjectItem } from "../types";

export const getPersonSchema = (siteUrl: string, achievements: AchievementItem[] = []) => {
  const credentials = achievements.flatMap((achievement) => {
    if (
      achievement.award !== "Official Credential" ||
      !achievement.description ||
      !achievement.url
    ) {
      return [];
    }

    return [{
      "@type": "EducationalOccupationalCredential",
      "name": achievement.title,
      "credentialCategory": "Certification",
      "recognizedBy": {
        "@type": "Organization",
        "name": achievement.description
      },
      "url": achievement.url
    }];
  });

  return {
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
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "JECRC University",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Jaipur",
        "addressRegion": "Rajasthan",
        "addressCountry": "IN"
      }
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
    ...(credentials.length > 0 ? { "hasCredential": credentials } : {}),
    "sameAs": [
      "https://github.com/ChhatreshKhatri",
      "https://www.linkedin.com/in/chhatreshkhatri",
      "https://x.com/chhatreshkhatri",
      "https://www.instagram.com/chhatreshkhatri/",
      "https://www.facebook.com/chhatreshkhatri/",
      "https://www.youtube.com/@chhatreshkhatri",
      "https://leetcode.com/u/chhatreshkhatri/",
      "https://www.geeksforgeeks.org/profile/chhatreshkhatri",
      "https://www.credly.com/users/chhatreshkhatri",
      "https://www.google.com/search?kgmid=/g/11tnxglrpn"
    ]
  };
};

export const getWebsiteSchema = (siteUrl: string, personId?: string) => ({
  "@type": "WebSite",
  "@id": new URL("/#website", siteUrl).href,
  "name": "Chhatresh Khatri",
  "url": siteUrl,
  "inLanguage": "en",
  ...(personId ? { "publisher": { "@id": personId } } : {})
});

export const getBreadcrumbSchema = (
  siteUrl: string,
  canonicalURL: string,
  pageTitle?: string
) => {
  const pathname = new URL(canonicalURL).pathname;
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return null;

  const fallbackName = segments[segments.length - 1]
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  const leafName = pageTitle?.split(/[|—]/)[0].trim() || fallbackName;

  return {
    "@type": "BreadcrumbList",
    "@id": `${canonicalURL}#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": new URL("/", siteUrl).href
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": leafName,
        "item": canonicalURL
      }
    ]
  };
};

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
    const liveUrl = project.links?.find((l) =>
      l.type.toLowerCase().includes("live")
    )?.url;
    const codeRepo = project.links?.find((l) =>
      l.type.toLowerCase().includes("github")
    )?.url;
    const isApplication = Boolean(liveUrl);
    const itemTypes = [
      ...(isApplication ? ["SoftwareApplication"] : []),
      ...(codeRepo ? ["SoftwareSourceCode"] : [])
    ];
    const itemType = itemTypes.length > 1 ? itemTypes : itemTypes[0] ?? "CreativeWork";

    return {
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": itemType,
        "@id": `${canonicalURL}#${slug}`,
        "name": project.heading,
        "headline": project.subHeading,
        "description": project.description,
        "image": project.image,
        "url": liveUrl ?? `${canonicalURL}#${slug}`,
        ...(isApplication
          ? {
              "applicationCategory": "WebApplication",
              "operatingSystem": "Web"
            }
          : {}),
        "author": { "@id": personId },
        ...(codeRepo ? { "codeRepository": codeRepo } : {}),
        ...(project.tags && project.tags.length > 0
          ? { "keywords": project.tags.map((t) => t.name).join(", ") }
          : {}),
      },
    };
  }),
});

export const generateGraphSchema = (options: GraphSchemaOptions) => {
  const { siteUrl, canonicalURL, schemaType, title, description, noindex = false, projects, achievements } = options;
  const websiteId = new URL("/#website", siteUrl).href;
  const personId = new URL("/#person", siteUrl).href;
  const isProfilePage = schemaType === "ProfilePage";
  const isHomepage = canonicalURL === new URL("/", siteUrl).href;
  const isNotFound = noindex || new URL(canonicalURL).pathname === "/404";
  const hasProjects = Array.isArray(projects) && projects.length > 0;
  const includePerson = isProfilePage || isHomepage || hasProjects;
  const person = getPersonSchema(siteUrl, achievements);
  const website = getWebsiteSchema(siteUrl, includePerson ? personId : undefined);
  const breadcrumb = isNotFound ? null : getBreadcrumbSchema(siteUrl, canonicalURL, title);

  const graph: Record<string, unknown>[] = [website];

  if (includePerson) {
    graph.push(person);
  }

  if (breadcrumb) {
    graph.push(breadcrumb);
  }

  const page: Record<string, unknown> = {
    "@type": isProfilePage ? "ProfilePage" : hasProjects ? "CollectionPage" : "WebPage",
    "@id": `${canonicalURL}#webpage`,
    "url": canonicalURL,
    "name": title,
    "description": description,
    "inLanguage": "en",
    "isPartOf": { "@id": websiteId },
    ...(breadcrumb ? { "breadcrumb": { "@id": `${canonicalURL}#breadcrumb` } } : {})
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
