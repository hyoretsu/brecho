"use client";

import { Check, X } from "lucide-react";
import { useId } from "react";
import type { Person, Product } from "~/lib/prisma";
import { ProductBadges } from "./ProductBadges";
import { ProductForm } from "./ProductForm";
import { ProductMeta } from "./ProductMeta";

interface ProductEditPanelProps {
	error: string | null;
	isPending: boolean;
	onCancel: () => void;
	onSubmit: (formData: FormData) => void;
	people: Person[];
	product: Product;
}

export function ProductEditPanel({
	error,
	isPending,
	onCancel,
	onSubmit,
	people,
	product,
}: ProductEditPanelProps) {
	const formId = useId();

	return (
		<li className="overflow-hidden rounded-xl border border-stone-200 bg-blue-50 ring-2 ring-blue-300">
			<div className="flex items-center gap-3 border-blue-200 border-b bg-white p-4">
				<div aria-hidden="true" className="select-none text-stone-300 text-xl" title="Produto em edição">
					⠿
				</div>
				<div className="min-w-0 flex-1">
					<div className="flex items-center gap-2">
						<span className="truncate font-medium text-sm text-stone-800">{product.name}</span>
						<ProductBadges product={product} />
					</div>
					<ProductMeta product={product} />
				</div>
				<div className="flex gap-2">
					<button
						aria-label="Salvar alterações"
						className="inline-flex size-7 items-center justify-center rounded bg-stone-800 text-white hover:bg-stone-700 disabled:opacity-50"
						disabled={isPending}
						form={formId}
						title="Salvar"
						type="submit"
					>
						<Check aria-hidden="true" size={14} />
					</button>
					<button
						aria-label="Cancelar edição"
						className="inline-flex size-7 items-center justify-center rounded border border-stone-200 text-stone-600 hover:bg-stone-50"
						onClick={onCancel}
						title="Cancelar"
						type="button"
					>
						<X aria-hidden="true" size={14} />
					</button>
				</div>
			</div>
			<div className="p-4">
				{error && <p className="mb-2 text-red-500 text-sm">{error}</p>}
				<ProductForm
					defaultValues={product}
					formId={formId}
					hideSubmit
					isPending={isPending}
					onSubmit={onSubmit}
					people={people}
					submitLabel="Salvar alterações"
					title=""
				/>
			</div>
		</li>
	);
}
