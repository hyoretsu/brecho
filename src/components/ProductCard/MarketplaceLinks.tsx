import Image from "next/image";

const marketplaceIconUrl = (marketplace: string) => `/icons/${marketplace}.avif`;

const marketplaceNames = new Map([
	["ml", "Mercado Livre"],
	["olx", "OLX"],
]);

export interface ProductCardMarketplaceLinksProps {
	productId: string;
	urls: string[][];
}

export function ProductCardMarketplaceLinks({ productId, urls }: ProductCardMarketplaceLinksProps) {
	return (
		<div className="mt-auto flex flex-wrap gap-2">
			{urls.map(([marketplace, url]) => {
				const iconUrl = marketplaceIconUrl(marketplace);
				const marketplaceName = marketplaceNames.get(marketplace)!;

				return (
					<a
						className={"flex gap-1 transition-all hover:brightness-90"}
						href={url}
						key={`${productId}-${marketplace}`}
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
	);
}
