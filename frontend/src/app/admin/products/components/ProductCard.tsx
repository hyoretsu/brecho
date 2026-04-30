import { Pencil, Trash2 } from "lucide-react";
import type { DragEvent } from "react";
import type { Product } from "sql/types";
import { cn } from "~/lib/utils";
import { ProductBadges } from "./ProductBadges";
import { ProductMeta } from "./ProductMeta";

interface ProductCardProps {
	dragId: string | null;
	dragOverId: string | null;
	isPending: boolean;
	onDelete: (id: string, name: string) => void;
	onDragEnd: () => void;
	onDragOver: (event: DragEvent, overId: string) => void;
	onDragStart: (id: string) => void;
	onDrop: (event: DragEvent) => void;
	onEdit: (id: string) => void;
	product: Product;
}

export function ProductCard({
	dragId,
	dragOverId,
	isPending,
	onDelete,
	onDragEnd,
	onDragOver,
	onDragStart,
	onDrop,
	onEdit,
	product,
}: ProductCardProps) {
	return (
		<li
			className={cn(
				"flex items-center gap-3 rounded-xl border bg-white p-4 transition-all",
				dragId === product.id ? "opacity-40" : "opacity-100",
				dragOverId === product.id ? "border-stone-400 shadow-md" : "border-stone-200",
			)}
			draggable
			onDragEnd={onDragEnd}
			onDragOver={event => onDragOver(event, product.id)}
			onDragStart={() => onDragStart(product.id)}
			onDrop={onDrop}
		>
			<div
				className="cursor-grab select-none text-stone-300 text-xl active:cursor-grabbing"
				title="Arrastar para reordenar"
			>
				⠿
			</div>

			<div className="min-w-0 flex-1">
				<div className="flex items-center gap-2">
					<span
						className={cn(
							"truncate font-medium text-sm text-stone-800",
							product.sold && "text-stone-500 line-through",
						)}
					>
						{product.name}
					</span>
					<ProductBadges product={product} />
				</div>
				<ProductMeta product={product} struckThrough={product.sold} />
			</div>

			<div className="flex gap-2">
				<button
					aria-label={`Editar ${product.name}`}
					className="inline-flex size-7 items-center justify-center rounded border border-stone-200 text-stone-600 hover:bg-stone-50"
					onClick={() => onEdit(product.id)}
					title="Editar"
					type="button"
				>
					<Pencil aria-hidden="true" size={14} />
				</button>
				<button
					aria-label={`Excluir ${product.name}`}
					className="inline-flex size-7 items-center justify-center rounded border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-50"
					disabled={isPending}
					onClick={() => onDelete(product.id, product.name)}
					title="Excluir"
					type="button"
				>
					<Trash2 aria-hidden="true" size={14} />
				</button>
			</div>
		</li>
	);
}
