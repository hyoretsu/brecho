export interface ProductsBadgeProps {
	productsN: number;
}

export function ProductsBadge({ productsN }: ProductsBadgeProps) {
	const text = productsN === 1 ? "item" : "itens";

	return (
		<span className="ml-auto rounded-full bg-stone-100 px-2.5 py-1 text-stone-500 text-xs">
			{productsN} {text}
		</span>
	);
}
