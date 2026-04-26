import path from "node:path";
import { defineConfig } from "prisma/config";

export default defineConfig({
	datasource: {
		url: process.env.DATABASE_URL!,
	},
	migrations: {
		path: path.resolve(__dirname, "./src/migrations"),
	},
	schema: path.resolve(__dirname, "./src"),
});
