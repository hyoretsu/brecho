import { ProductCard } from "@components/ProductCard";
import ky from "ky";
import type { Product } from "~/types";

export const dynamic = "force-dynamic";

export default async function Page() {
	const products = await ky.get(`${process.env.NEXT_PUBLIC_CDN_URL}/products.json`).json<Product[]>();

	return (
		<>
			<header className="sticky top-0 z-20 border-stone-200 border-b bg-white shadow-sm">
				<div className="mx-auto flex max-w-5xl items-center gap-3 px-5 py-4">
					<span className="text-3xl leading-none">🛍️</span>
					<div>
						<h1 className="font-bold text-lg text-stone-800 leading-tight">Brechó</h1>
						<p className="text-stone-400 text-xs">Itens disponíveis para venda</p>
					</div>
					{products.length > 0 && (
						<span className="ml-auto rounded-full bg-stone-100 px-2.5 py-1 text-stone-500 text-xs">
							{products.length} {products.length === 1 ? "item" : "itens"}
						</span>
					)}
				</div>
			</header>

			<main className="mx-auto max-w-5xl px-5 py-8">
				{products.length === 0 ? (
					<div className="py-20 text-center text-stone-400">
						<p className="mb-3 text-4xl">📦</p>
						<p>Nenhum produto cadastrado ainda.</p>
					</div>
				) : (
					<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{products
							.filter(product => !product.hidden)
							.map((product, i) => (
								<ProductCard key={i} product={product} />
							))}
					</div>
				)}
			</main>
		</>
	);
}
