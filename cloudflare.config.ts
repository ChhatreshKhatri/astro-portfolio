import { bindings, defineConfig } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env, .env.example, dist\server\.dev.vars. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "astro-portfolio",
		compatibilityDate: "2026-10-12",
		compatibilityFlags: [
			"global_fetch_strictly_public",
		],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		workersDev: false,
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "404-page",
			runWorkerFirst: ["/", "/about*", "/projects*", "/privacy-policy*", "/rss.xml"],
		},
		env: {
			SESSION: bindings.kv({
				id: "9d8324dc82e94e2ca728824d49163b10",
			}),
			ASSETS: bindings.assets(),
		},
	},
});
