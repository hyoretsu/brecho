import type { Marketplace, Product } from "~/types";
import { MarketplaceLink } from "./Link";

export interface MarketplaceLinksProps extends Pick<Product, "price" | "urls"> {
	productId: string;
	productName: string;
}

export function MarketplaceLinks({ price, productId, productName, urls }: MarketplaceLinksProps) {
	const whatsappMessage = `Olá! Tenho interesse no produto "${productName}" por R$ ${price}. Ainda está disponível?`;

	return (
		<div className="mt-auto flex flex-wrap gap-2">
			<MarketplaceLink
				marketplace="whatsapp"
				url={`https://wa.me/5583999027523?text=${encodeURIComponent(whatsappMessage)}`}
			/>

			{urls &&
				Object.entries(urls).map(([marketplace, url]) => (
					<MarketplaceLink
						key={`${productId}-${marketplace}`}
						marketplace={marketplace as Marketplace}
						url={url}
					/>
				))}
		</div>
	);
}
