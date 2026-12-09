import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "haio-symposium",
		compatibilityDate: "2026-09-29",
		workersDev: true,
		previewUrls: false,
		assets: {
			notFoundHandling: "none",
		},
		domains: [
			"haiosymposium.com",
			"www.haiosymposium.com",
		],
	},
});
