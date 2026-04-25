import Image from "next/image";
import type { Product } from "~/types";
import { Carousel } from "../Carousel";
import { ExpandableDescription } from "./ExpandableDescription";

const marketplaceNames = new Map([
	["ml", "Mercado Livre"],
	["olx", "OLX"],
]);

interface ProductCardProps {
	product: Product;
}

export function ProductCard({
	product: { description = "", id, images, links = {}, name, negotiable = false, price, warning },
}: ProductCardProps) {
	const marketplaceLinks = Object.entries(links);

	const marketplaceIconUrl = (marketplace: string) => `/icons/${marketplace}.avif`;
	const imageUrl = (file: string) => `${process.env.NEXT_PUBLIC_CDN_URL}/${id}/${file}`;

	return (
		<article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md">
			<Carousel images={images.map(imageUrl)} name={name} />

			<div className="flex flex-1 flex-col gap-3 p-4">
				<div className="flex items-start justify-between gap-2">
					<h2 className="font-semibold text-stone-800 leading-snug">{name}</h2>
					<div className="flex shrink-0 flex-col items-end gap-1">
						<span className="whitespace-nowrap font-bold text-green-600 text-lg">R$ {price}</span>
						{negotiable && (
							<span className="rounded-full bg-blue-100 px-2 py-0.5 font-medium text-blue-700 text-xs">
								Negociável
							</span>
						)}
					</div>
				</div>

				{description && <ExpandableDescription description={description} />}

				{warning && (
					<div className="flex gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-800 text-xs leading-relaxed">
						<span className="mt-px shrink-0">⚠️</span>
						<p>{warning}</p>
					</div>
				)}

				{marketplaceLinks.length > 0 && (
					<div className="mt-auto flex flex-wrap gap-2">
						{marketplaceLinks.map(([marketplace, url]) => {
							const iconUrl = marketplaceIconUrl(marketplace);
							const marketplaceName = marketplaceNames.get(marketplace)!;

							return (
								<a
									className={"flex gap-1 transition-all hover:brightness-90"}
									href={url}
									key={`${id}-${marketplace}`}
									rel="noreferrer"
									target="_blank"
									title={marketplaceName}
								>
									<Image
										alt={marketplaceName}
										className="rounded"
										height={32}
										src={iconUrl}
										unoptimized
										width={32}
									/>
								</a>
							);
						})}
					</div>
				)}
			</div>
		</article>
	);
}
