import Link from "next/link";
import type { ReactNode } from "react";

type AdminTab = "people" | "products";

interface AdminShellProps {
	activeTab: AdminTab;
	children: ReactNode;
	peopleCount: number;
	productsCount: number;
	secretKey: string;
}

export function AdminShell({ activeTab, children, peopleCount, productsCount, secretKey }: AdminShellProps) {
	const tabs = [
		{ href: "/admin/products", key: "products", label: `Produtos (${productsCount})` },
		{ href: "/admin/people", key: "people", label: `Pessoas (${peopleCount})` },
	] satisfies Array<{ href: string; key: AdminTab; label: string }>;

	return (
		<div className="min-h-dvh bg-stone-50">
			<header className="border-stone-200 border-b bg-white px-6 py-4 shadow-sm">
				<div className="mx-auto flex max-w-5xl items-center justify-between">
					<h1 className="font-bold text-stone-800 text-xl">Painel Admin</h1>
					<a className="text-sm text-stone-400 transition-colors hover:text-stone-600" href="/">
						← Voltar ao site
					</a>
				</div>
			</header>

			<div className="mx-auto max-w-5xl px-6 py-6">
				<div className="mb-6 flex gap-1 rounded-xl bg-stone-200 p-1">
					{tabs.map(tab => (
						<Link
							className={`flex-1 rounded-lg px-4 py-2 text-center font-medium text-sm transition-all ${
								activeTab === tab.key
									? "bg-white text-stone-900 shadow-sm"
									: "text-stone-500 hover:text-stone-700"
							}`}
							href={{
								pathname: tab.href,
								query: { secretKey },
							}}
							key={tab.key}
						>
							{tab.label}
						</Link>
					))}
				</div>

				{children}
			</div>
		</div>
	);
}
