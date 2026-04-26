import vinext from "vinext";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";

export default defineConfig({
	plugins: [svgr(), vinext()],
	resolve: {
		tsconfigPaths: true,
	},
	server: {
		allowedHosts: [process.env.NEXT_PUBLIC_APP_URL || ""]
			.filter(Boolean)
			.map(each => each.replace(/(^https?:\/\/|\/$)/, "")),
	},
	ssr: {
		external: ["pg", "sharp"],
	},
});
