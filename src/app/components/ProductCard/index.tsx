import { range } from "es-toolkit";
import type { Product } from "~/lib/prisma";
import { productImageUrl } from "~/lib/productImages";
import { Carousel } from "../Carousel";
import { ExpandableDescription } from "./ExpandableDescription";
import { MarketplaceLinks } from "./MarketplaceLinks";
import { ProductCardPrice } from "./Price";
import { ProductCardTitle } from "./Title";
import { ProductCardWarning } from "./Warning";

interface ProductCardProps {
	product: Product;
}

export function ProductCard({
	product: { description = "", id, images, name, negotiable = false, owner, price, urls, warning },
}: ProductCardProps) {
	const imageUrl = (imageN: number) =>
		productImageUrl({
			baseUrl: process.env.NEXT_PUBLIC_CDN_URL,
			imageNumber: imageN + 1,
			productId: id,
		});

	return (
		<article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md">
			<Carousel images={range(images).map(imageUrl)} name={name} />

			<div className="flex flex-1 flex-col gap-3 p-4">
				<div className="flex items-start justify-between gap-2">
					<ProductCardTitle title={name} />

					<ProductCardPrice negotiable={negotiable} price={price} />
				</div>

				{description && <ExpandableDescription description={description} />}

				{warning && <ProductCardWarning warning={warning} />}

				<MarketplaceLinks product={{ id, name, owner, price, urls }} />
			</div>
		</article>
	);
}
