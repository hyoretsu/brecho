interface AdminEmptyStateProps {
	children: string;
}

export function AdminEmptyState({ children }: AdminEmptyStateProps) {
	return <p className="py-8 text-center text-sm text-stone-400">{children}</p>;
}
