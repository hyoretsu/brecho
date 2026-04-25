import { ProductsList } from "@components/ProductsList";
import ky from "ky";
import type { Product } from "~/types";
import { Header } from "./components/Header";

export const dynamic = "force-dynamic";

export default async function Page() {
	const products = await ky.get(`${process.env.NEXT_PUBLIC_CDN_URL}/products.json`).json<Product[]>();

	return (
		<>
			<Header productsN={products.length} />

			<main className="mx-auto max-w-5xl px-5 py-8">
				<ProductsList products={products} />
			</main>
		</>
	);
}
