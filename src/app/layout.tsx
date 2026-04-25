import type { ReactNode } from "react";
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cn } from "~/lib/utils";
import { siteName } from "./constants";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const description = "Eletrônicos, periféricos, acessórios e produtos seminovos à venda!";

export const metadata: Metadata = {
	description,
	metadataBase: process.env.NEXT_PUBLIC_SITE_URL!,
	openGraph: {
		description,
		locale: "pt_BR",
		siteName,
		title: siteName,
		type: "website",
	},
	title: siteName,
	twitter: {
		card: "summary_large_image",
		description,
		title: siteName,
	},
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html className={cn("font-sans", inter.variable)} lang="pt-BR">
			<body className="min-h-dvh bg-stone-50">{children}</body>
		</html>
	);
}
