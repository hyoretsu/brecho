import { ProductsList } from "@components/ProductsList";
import { getProducts } from "~/lib/products";
import { Header } from "./components/Header";

export const dynamic = "force-dynamic";

export default async function Page() {
	const products = await getProducts();

	return (
		<>
			<Header productsN={products.length} />

			<main className="mx-auto max-w-5xl px-5 py-8">
				<ProductsList products={products} />
			</main>
		</>
	);
}
