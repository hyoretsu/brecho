export type Marketplace = "ml" | "olx" | "whatsapp";

export interface Product {
	description?: string;
	hidden?: boolean;
	id: string;
	images: string[];
	name: string;
	negotiable?: boolean;
	price: number;
	urls?: {
		ml?: string;
		olx?: string;
		whatsapp?: string;
	};
	warning?: string;
}
