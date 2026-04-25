export interface Product {
	description?: string;
	hidden?: boolean;
	id: string;
	images: string[];
	name: string;
	negotiable?: boolean;
	price: number;
	urls?: {
		mercadolivre?: string;
		olx?: string;
	};
	warning?: string;
}
