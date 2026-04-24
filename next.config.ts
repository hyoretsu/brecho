import type { NextConfig } from "vinext";

export default {
	images: { unoptimized: true },
	output: "export",
	trailingSlash: true,
} satisfies NextConfig;
