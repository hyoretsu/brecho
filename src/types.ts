export interface Product {
	description?: string;
	hidden?: boolean;
	id: string;
	images: string[];
	links?: {
		mercadolivre?: string;
		olx?: string;
	};
	name: string;
	negotiable?: boolean;
	price: number;
	warning?: string;
}
