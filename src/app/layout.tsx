import type { ReactNode } from "react";
import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "~/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html className={cn("font-sans", inter.variable)} lang="pt-BR">
			<body className="min-h-dvh bg-stone-50">{children}</body>
		</html>
	);
}
