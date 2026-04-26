import Image from "next/image";
import type { Product } from "~/lib/prisma";
import { marketplaceIconUrl, marketplaceLabels } from "~/utils";

interface ProductMarketplaceIconsProps {
	urls: Product["urls"];
}

export function ProductMarketplaceIcons({ urls }: ProductMarketplaceIconsProps) {
	if (urls.length === 0) return null;

	return (
		<span className="flex gap-1">
			{urls
				.sort((a, b) => a.marketplace.localeCompare(b.marketplace))
				.map(({ marketplace }) => {
					const label = marketplaceLabels.get(marketplace)!;

					return (
						<Image
							alt={label}
							className="rounded"
							height={16}
							key={marketplace}
							src={marketplaceIconUrl(marketplace)}
							title={label}
							unoptimized
							width={16}
						/>
					);
				})}
		</span>
	);
}
