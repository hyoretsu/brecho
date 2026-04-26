import type { Product } from "~/lib/prisma";
import { createWhatsappUrl } from "~/utils";
import { MarketplaceLink } from "./Link";

interface MarketplaceLinksProps {
	product: Pick<Product, "id" | "name" | "owner" | "price" | "urls">;
}

export function MarketplaceLinks({ product: { id, name, owner, price, urls } }: MarketplaceLinksProps) {
	return (
		<div className="mt-auto flex flex-wrap gap-2">
			{urls
				.filter(({ marketplace, url }) => url !== null || marketplace === "whatsapp")
				.map(({ marketplace, url }) => {
					if (url === null && marketplace === "whatsapp" && owner.phoneNumber) {
						const whatsappMessage = `Olá, ${owner.name}! Tenho interesse no produto "${name}" por R$ ${price}. Ainda está disponível?`;
						url = createWhatsappUrl(owner.phoneNumber, whatsappMessage);
					}

					return <MarketplaceLink key={`${id}-${marketplace}`} marketplace={marketplace} url={url!} />;
				})}
		</div>
	);
}
