import type { Person } from "~/lib/prisma";
import { ProductForm } from "./ProductForm";

interface ProductCreatePanelProps {
	error: string | null;
	formKey: number;
	isPending: boolean;
	onSubmit: (formData: FormData) => void;
	people: Person[];
}

export function ProductCreatePanel({ error, formKey, isPending, onSubmit, people }: ProductCreatePanelProps) {
	return (
		<div>
			{error && <p className="mb-2 text-red-500 text-sm">{error}</p>}
			<ProductForm
				isPending={isPending}
				key={formKey}
				onSubmit={onSubmit}
				people={people}
				submitLabel="Criar Produto"
				title="Novo Produto"
			/>
		</div>
	);
}
