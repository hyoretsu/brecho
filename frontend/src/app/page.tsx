import { ProductsList } from "@app/components/ProductsList";
import prisma from "~/lib/prisma";
import { Header } from "./components/Header";

export const dynamic = "force-dynamic";

export default async function Page() {
	const products = await prisma.product.findMany({
		include: {
			owner: true,
			urls: true,
		},
		orderBy: {
			order: "asc",
		},
		where: {
			hidden: false,
			sold: false,
		},
	});

	return (
		<>
			<Header productsN={products.length} />

			<main className="mx-auto max-w-5xl px-5 py-8">
				<ProductsList products={products} />
			</main>
		</>
	);
}
