import path from "node:path";
import { defineConfig, env } from "prisma/config";
import "dotenv/config";

export default defineConfig({
	datasource: {
		url: env("DATABASE_URL"),
	},
	migrations: {
		path: path.resolve(__dirname, "./src/migrations"),
	},
	schema: path.resolve(__dirname, "./src"),
});
