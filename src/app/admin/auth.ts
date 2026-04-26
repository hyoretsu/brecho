import { redirect } from "next/navigation";

export interface AdminPageProps {
	searchParams: Promise<{ secretKey?: string }>;
}

export async function requireAdmin(searchParams: AdminPageProps["searchParams"]): Promise<string> {
	const { secretKey } = await searchParams;

	if (secretKey !== process.env.SECRET_KEY) {
		redirect("/");
	}

	return secretKey!;
}
