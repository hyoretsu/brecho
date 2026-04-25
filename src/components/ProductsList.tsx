import type { Product } from "~/types";
import { ProductCard } from "./ProductCard";

export interface ProductsListProps {
	products: Product[];
}

export function ProductsList({ products }: ProductsListProps) {
	if (products.length === 0) {
		return (
			<div className="py-20 text-center text-stone-400">
				<p className="mb-3 text-4xl">📦</p>
				<p>Nenhum produto cadastrado ainda.</p>
			</div>
		);
	}

	return (
		<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
			{products
				.filter(product => !product.hidden)
				.map(product => (
					<ProductCard key={product.id} product={product} />
				))}
		</div>
	);
}
