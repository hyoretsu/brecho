import type { ReactNode } from "react";
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cn } from "~/lib/utils";
import { siteName } from "./constants";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
	title: siteName,
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html className={cn("font-sans", inter.variable)} lang="pt-BR">
			<body className="min-h-dvh bg-stone-50">{children}</body>
		</html>
	);
}
