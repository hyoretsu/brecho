import prisma from "~/lib/prisma";
import { AdminShell } from "../AdminShell";
import { type AdminPageProps, requireAdmin } from "../auth";
import { ProductsSection } from "./components/ProductsSection";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage({ searchParams }: AdminPageProps) {
	const secretKey = await requireAdmin(searchParams);

	const [people, products] = await Promise.all([
		prisma.person.findMany({
			orderBy: {
				name: "asc",
			},
		}),
		prisma.product.findMany({
			include: {
				owner: true,
				urls: true,
			},
			orderBy: {
				order: "asc",
			},
		}),
	]);

	return (
		<AdminShell
			activeTab="products"
			peopleCount={people.length}
			productsCount={products.length}
			secretKey={secretKey}
		>
			<ProductsSection
				key={products
					.map(product => {
						const urlsKey = product.urls
							.map(url => `${url.marketplace}:${url.url ?? ""}`)
							.sort()
							.join("|");

						return `${product.id}:${product.order}:${urlsKey}`;
					})
					.join(",")}
				people={people}
				products={products}
			/>
		</AdminShell>
	);
}
