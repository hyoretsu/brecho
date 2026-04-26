import type { ProductFormProps } from "./types";

export function ProductFormSubmit({
	cancelLabel,
	isPending,
	onCancel,
	submitLabel,
}: Pick<ProductFormProps, "cancelLabel" | "isPending" | "onCancel" | "submitLabel">) {
	return (
		<div className="mt-5 flex justify-end gap-2">
			{onCancel && (
				<button
					className="rounded-lg border border-stone-200 px-4 py-2 font-medium text-sm text-stone-600 transition-colors hover:bg-stone-50"
					onClick={onCancel}
					type="button"
				>
					{cancelLabel ?? "Cancelar"}
				</button>
			)}
			<button
				className="rounded-lg bg-stone-800 px-4 py-2 font-medium text-sm text-white transition-colors hover:bg-stone-700 disabled:opacity-50"
				disabled={isPending}
				type="submit"
			>
				{isPending ? "Salvando..." : submitLabel}
			</button>
		</div>
	);
}
