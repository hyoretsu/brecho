import Image from "next/image";
import type { Marketplace } from "~/lib/prisma";

const marketplaceIconUrl = (marketplace: Marketplace) => `/icons/${marketplace}.avif`;
const marketplaceNames = new Map<Marketplace, string>([
	["ml", "Mercado Livre"],
	["olx", "OLX"],
	["whatsapp", "WhatsApp"],
]);

interface MarketplaceLinkProps {
	marketplace: Marketplace;
	url: string;
}

export function MarketplaceLink({ marketplace, url }: MarketplaceLinkProps) {
	const name = marketplaceNames.get(marketplace)!;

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
