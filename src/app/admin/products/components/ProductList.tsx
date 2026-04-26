import type { DragEvent } from "react";
import type { Person, Product } from "~/lib/prisma";
import { AdminEmptyState } from "../../components/AdminEmptyState";
import { ProductCard } from "./ProductCard";
import { ProductEditPanel } from "./ProductEditPanel";

interface ProductListProps {
	dragId: string | null;
	dragOverId: string | null;
	editingId: string | null;
	isPending: boolean;
	onCancelEdit: () => void;
	onDelete: (id: string, name: string) => void;
	onDragEnd: () => void;
	onDragOver: (event: DragEvent, overId: string) => void;
	onDragStart: (id: string) => void;
	onDrop: (event: DragEvent) => void;
	onEdit: (id: string) => void;
	onUpdate: (id: string, formData: FormData) => void;
	people: Person[];
	products: Product[];
	updateError: string | null;
}

export function ProductList({
	dragId,
	dragOverId,
	editingId,
	isPending,
	onCancelEdit,
	onDelete,
	onDragEnd,
	onDragOver,
	onDragStart,
	onDrop,
	onEdit,
	onUpdate,
	people,
	products,
	updateError,
}: ProductListProps) {
	if (products.length === 0) {
		return (
			<div className="rounded-xl border border-stone-200 bg-white">
				<AdminEmptyState>Nenhum produto cadastrado.</AdminEmptyState>
			</div>
		);
	}

	return (
		<ul className="space-y-2">
			{products.map(product =>
				editingId === product.id ? (
					<ProductEditPanel
						error={updateError}
						isPending={isPending}
						key={product.id}
						onCancel={onCancelEdit}
						onSubmit={formData => onUpdate(product.id, formData)}
						people={people}
						product={product}
					/>
				) : (
					<ProductCard
						dragId={dragId}
						dragOverId={dragOverId}
						isPending={isPending}
						key={product.id}
						onDelete={onDelete}
						onDragEnd={onDragEnd}
						onDragOver={onDragOver}
						onDragStart={onDragStart}
						onDrop={onDrop}
						onEdit={onEdit}
						product={product}
					/>
				),
			)}
		</ul>
	);
}
