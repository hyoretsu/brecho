import type { Product } from "sql/types";
import { cn } from "~/lib/utils";
import { ProductMarketplaceIcons } from "./ProductMarketplaceIcons";

interface ProductMetaProps {
	product: Product;
	struckThrough?: boolean;
}

export function ProductMeta({ product: { images, owner, price, urls }, struckThrough }: ProductMetaProps) {
	return (
		<div
			className={cn(
				"mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-stone-400 text-xs",
				struckThrough && "line-through",
			)}
		>
			<span>{owner.fullName}</span>
			<span>·</span>
			<span className="inline-block font-medium text-green-600 tabular-nums">R$ {price}</span>
			<span>·</span>
			{images > 0 && (
				<span className="inline-block tabular-nums">
					{images} {images > 1 ? "fotos" : "foto"}
				</span>
			)}
			<span>·</span>
			<ProductMarketplaceIcons urls={urls} />
		</div>
	);
}
