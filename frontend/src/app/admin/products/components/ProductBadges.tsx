import type { Product } from "sql/types";

interface ProductBadgesProps {
	product: Product;
}

export function ProductBadges({ product }: ProductBadgesProps) {
	return (
		<>
			{product.hidden && (
				<span className="rounded bg-stone-100 px-1.5 py-0.5 text-stone-400 text-xs">Oculto</span>
			)}
			{product.negotiable && (
				<span className="rounded bg-blue-100 px-1.5 py-0.5 text-blue-600 text-xs">Negociável</span>
			)}
		</>
	);
}
