import prisma from "~/lib/prisma";
import { AdminShell } from "../AdminShell";
import { type AdminPageProps, requireAdmin } from "../auth";
import { PeopleSection } from "./components/PeopleSection";

export const dynamic = "force-dynamic";

export default async function AdminPeoplePage({ searchParams }: AdminPageProps) {
	const secretKey = await requireAdmin(searchParams);

	const [people, products] = await Promise.all([
		prisma.person.findMany({
			orderBy: {
				fullName: "asc",
			},
		}),
		prisma.product.findMany({
			select: {
				ownerId: true,
			},
		}),
	]);

	const productCountsByOwnerId = products.reduce<Record<string, number>>((counts, product) => {
		counts[product.ownerId] = (counts[product.ownerId] ?? 0) + 1;
		return counts;
	}, {});

	return (
		<AdminShell
			activeTab="people"
			peopleCount={people.length}
			productsCount={products.length}
			secretKey={secretKey}
		>
			<PeopleSection people={people} productCountsByOwnerId={productCountsByOwnerId} />
		</AdminShell>
	);
}
