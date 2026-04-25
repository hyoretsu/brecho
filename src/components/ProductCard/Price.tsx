export interface ProductCardPriceProps {
	negotiable: boolean;
	price: number;
}

export function ProductCardPrice({ price, negotiable }: ProductCardPriceProps) {
	return (
		<div className="flex shrink-0 flex-col items-end gap-1">
			<span className="whitespace-nowrap font-bold text-green-600 text-lg">R$ {price}</span>

			{negotiable && (
				<span className="rounded-full bg-blue-100 px-2 py-0.5 font-medium text-blue-700 text-xs">
					Negociável
				</span>
			)}
		</div>
	);
}
