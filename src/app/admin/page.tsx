import { redirect } from "next/navigation";
import { type AdminPageProps, requireAdmin } from "./auth";

export const dynamic = "force-dynamic";

export default async function AdminPage({ searchParams }: AdminPageProps) {
	const secretKey = await requireAdmin(searchParams);

	redirect(`/admin/products?secretKey=${encodeURIComponent(secretKey)}`);
}
