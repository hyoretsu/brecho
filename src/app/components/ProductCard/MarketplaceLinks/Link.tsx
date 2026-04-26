import Image from "next/image";
import type { Marketplace } from "~/lib/prisma";
import { marketplaceIconUrl, marketplaceLabels } from "~/utils";

interface MarketplaceLinkProps {
	marketplace: Marketplace;
	url: string;
}

export function MarketplaceLink({ marketplace, url }: MarketplaceLinkProps) {
	const name = marketplaceLabels.get(marketplace)!;

	return (
		<a
			className={"flex gap-1 transition-all hover:brightness-90"}
			href={url}
			rel="noreferrer"
			target="_blank"
			title={name}
		>
			<Image
				alt={name}
				className="rounded"
				height={32}
				src={marketplaceIconUrl(marketplace)}
				unoptimized
				width={32}
			/>
		</a>
	);
}
