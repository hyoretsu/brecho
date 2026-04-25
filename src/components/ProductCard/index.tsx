import type { Product } from "~/types";
import { Carousel } from "../Carousel";
import { ExpandableDescription } from "./ExpandableDescription";
import { ProductCardMarketplaceLinks } from "./MarketplaceLinks";
import { ProductCardPrice } from "./Price";
import { ProductCardTitle } from "./Title";
import { ProductCardWarning } from "./Warning";

interface ProductCardProps {
	product: Product;
}

export function ProductCard({
	product: { description = "", id, images, name, negotiable = false, price, urls = {}, warning },
}: ProductCardProps) {
	const linkEntries = Object.entries(urls);

	const imageUrl = (file: string) => `${process.env.NEXT_PUBLIC_CDN_URL}/${id}/${file}`;

	return (
		<article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md">
			<Carousel images={images.map(imageUrl)} name={name} />

			<div className="flex flex-1 flex-col gap-3 p-4">
				<div className="flex items-start justify-between gap-2">
					<ProductCardTitle title={name} />

					<ProductCardPrice negotiable={negotiable} price={price} />
				</div>

				{description && <ExpandableDescription description={description} />}

				{warning && <ProductCardWarning warning={warning} />}

				{linkEntries.length > 0 && <ProductCardMarketplaceLinks productId={id} urls={linkEntries} />}
			</div>
		</article>
	);
}
