import type { NextConfig } from "vinext";

export default {
	experimental: {
		serverActions: {
			bodySizeLimit: "64mb",
		},
	},
	images: {
		unoptimized: true,
	},
} satisfies NextConfig;
