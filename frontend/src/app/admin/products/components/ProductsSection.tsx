"use client";

import type { DragEvent } from "react";
import { useEffect, useMemo, useState, useTransition } from "react";
import type { Person, Product } from "sql/types";
import { createProduct, deleteProduct, reorderProducts, updateProduct } from "../../actions";
import { SectionHeader } from "../../components/SectionHeader";
import { ProductCreatePanel } from "./ProductCreatePanel";
import { ProductList } from "./ProductList";

interface ProductsSectionProps {
	people: Person[];
	products: Product[];
}

export function ProductsSection({ people, products: initialProducts }: ProductsSectionProps) {
	const [products, setProducts] = useState(initialProducts);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [showForm, setShowForm] = useState(false);
	const [formKey, setFormKey] = useState(0);
	const [createError, setCreateError] = useState<string | null>(null);
	const [updateError, setUpdateError] = useState<string | null>(null);
	const [dragId, setDragId] = useState<string | null>(null);
	const [dragOverId, setDragOverId] = useState<string | null>(null);
	const [showOnlyAvailable, setShowOnlyAvailable] = useState(true);
	const [isPending, startTransition] = useTransition();

	const filteredProductsCount = useMemo(
		() => (showOnlyAvailable ? products.filter(product => !product.sold).length : products.length),
		[products, showOnlyAvailable],
	);

	useEffect(() => {
		setProducts(initialProducts);
	}, [initialProducts]);

	const handleCreate = (formData: FormData) => {
		setCreateError(null);
		startTransition(async () => {
			const result = await createProduct(formData);
			if (result?.error) {
				setCreateError(result.error);
				return;
			}
			setFormKey(k => k + 1);
			setShowForm(false);
		});
	};

	const handleUpdate = (id: string, formData: FormData) => {
		setUpdateError(null);
		startTransition(async () => {
			const result = await updateProduct(id, formData);
			if (result?.error) {
				setUpdateError(result.error);
				return;
			}
			setEditingId(null);
		});
	};

	const handleDelete = (id: string, name: string) => {
		if (!confirm(`Excluir "${name}"?`)) return;
		startTransition(async () => {
			setProducts(prev => prev.filter(p => p.id !== id));
			await deleteProduct(id);
		});
	};

	const handleDragStart = (id: string) => {
		setDragId(id);
	};

	const handleDragOver = (event: DragEvent, overId: string) => {
		event.preventDefault();
		if (!dragId || dragId === overId) return;
		setDragOverId(overId);
		setProducts(prev => {
			const from = prev.findIndex(p => p.id === dragId);
			const to = prev.findIndex(p => p.id === overId);
			if (from === to) return prev;
			const next = [...prev];
			const [moved] = next.splice(from, 1);
			next.splice(to, 0, moved);
			return next;
		});
	};

	const handleDrop = (event: DragEvent) => {
		event.preventDefault();
		setDragId(null);
		setDragOverId(null);
		startTransition(() => reorderProducts(products.map(p => p.id)));
	};

	const handleDragEnd = () => {
		setDragId(null);
		setDragOverId(null);
	};

	return (
		<div className="space-y-4">
			<SectionHeader
				actionLabel={showForm ? "Cancelar" : "+ Adicionar"}
				description="Arraste para reordenar"
				onAction={() => {
					setShowForm(v => !v);
					setCreateError(null);
				}}
				title={`Produtos (${filteredProductsCount})`}
			/>
			<label className="flex cursor-pointer items-center gap-2 text-sm text-stone-600">
				<input
					checked={showOnlyAvailable}
					className="size-4 rounded border-stone-300"
					onChange={event => setShowOnlyAvailable(event.target.checked)}
					type="checkbox"
				/>
				Mostrar apenas não vendidos
			</label>

			{showForm && (
				<ProductCreatePanel
					error={createError}
					formKey={formKey}
					isPending={isPending}
					onSubmit={handleCreate}
					people={people}
				/>
			)}

			<ProductList
				dragId={dragId}
				dragOverId={dragOverId}
				editingId={editingId}
				isPending={isPending}
				onCancelEdit={() => {
					setEditingId(null);
					setUpdateError(null);
				}}
				onDelete={handleDelete}
				onDragEnd={handleDragEnd}
				onDragOver={handleDragOver}
				onDragStart={handleDragStart}
				onDrop={handleDrop}
				onEdit={id => {
					setEditingId(id);
					setUpdateError(null);
				}}
				onUpdate={handleUpdate}
				people={people}
				products={products}
				showOnlyAvailable={showOnlyAvailable}
				updateError={updateError}
			/>
		</div>
	);
}
