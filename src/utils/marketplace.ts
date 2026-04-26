import type { Marketplace } from "~/lib/prisma";

export const marketplaces = ["ml", "olx", "whatsapp"] as Marketplace[];
export const marketplaceIconUrl = (marketplace: Marketplace) => `/icons/${marketplace}.avif`;
export const marketplaceLabels = new Map<Marketplace, string>([
	["ml", "Mercado Livre"],
	["olx", "OLX"],
	["whatsapp", "WhatsApp"],
]);

export const createWhatsappUrl = (phoneNumber: string, message?: string): string => {
	const url = new URL(`https://wa.me/${phoneNumber.replace(/\D/g, "")}`);

	if (message) {
		url.searchParams.set("text", message);
	}

	return url.toString();
};
