import rss from "@astrojs/rss";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const siteUrl = context.site ?? new URL("https://www.chhatreshkhatri.com/");
  const selfUrl = new URL("/rss.xml", siteUrl).href;

  return rss({
    title: "Chhatresh Khatri | Product Builder & AI Engineer",
    description: "Full-Stack Software Engineer building modern web applications, scalable backend systems, and AI products with React, Next.js, TypeScript, Java, and Node.js.",
    site: siteUrl,
    customData: `
			<language>en</language>
			<atom:link href="${selfUrl}" rel="self" type="application/rss+xml" xmlns:atom="http://www.w3.org/2005/Atom" />
		`,
    items: [
      {
        title: "Chhatresh Khatri | Product Builder & AI Engineer",
        link: new URL("/", siteUrl).href,
        description: "Full-Stack Software Engineer building modern web applications, scalable backend systems, and AI products with React, Next.js, TypeScript, Java, and Node.js.",
      },
      {
        title: "About Chhatresh Khatri | Experience & Skills",
        link: new URL("/about", siteUrl).href,
        description: "Explore Chhatresh Khatri's experience at LTM, Google Cloud, AWS and Azure AI certifications, education, and full-stack engineering skills.",
      },
      {
        title: "Projects by Chhatresh Khatri | Full-Stack & AI",
        link: new URL("/projects", siteUrl).href,
        description: "Explore full-stack and cloud projects built with Next.js, React, Java, Node.js, TypeScript, and Cloudflare.",
      },
    ],
  });
}
