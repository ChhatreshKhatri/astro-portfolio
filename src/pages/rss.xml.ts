import rss from "@astrojs/rss";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const now = new Date();
  const siteUrl = context.site ?? new URL("https://www.chhatreshkhatri.com/");

  return rss({
    title: "Chhatresh Khatri | Full-Stack Engineer & AI Product Builder",
    description: "Chhatresh Khatri Portfolio. Full-Stack Software Engineer specializing in modern web applications (Next.js, React, TypeScript), resilient backend systems (Java, Node.js), and intelligent AI product engineering.",
    site: context.site!,
    customData: `
			<language>en</language>
			<lastBuildDate>${now.toUTCString()}</lastBuildDate>
			<atom:link href="${context.site}rss.xml" rel="self" type="application/rss+xml" xmlns:atom="http://www.w3.org/2005/Atom" />
		`,
    items: [
      {
        title: "About | Experience, Skills & Credentials",
        link: new URL("/about", siteUrl).href,
        description: "Chhatresh Khatri About. Professional software engineering experience, AWS & Microsoft Azure AI credentials, education, and technical stack.",
        pubDate: new Date("2024-06-17T12:00:00+05:30"),
      },
      {
        title: "Projects Showcase | Full-Stack & AI Applications",
        link: new URL("/projects", siteUrl).href,
        description: "Chhatresh Khatri Projects. Curated engineering showcase of full-stack platforms, Cloudflare R2 storage systems, and award-winning deployments.",
        pubDate: new Date("2024-06-17T12:05:00+05:30"),
      },
    ],
  });
}
