import { MarketplaceUrlFields } from "./MarketplaceUrlFields";
import { ProductBasicFields } from "./ProductBasicFields";
import { ProductFormSubmit } from "./ProductFormSubmit";
import type { ProductFormProps } from "./types";

export function ProductForm({
	cancelLabel,
	defaultValues,
	formId,
	hideSubmit,
	isPending,
	onCancel,
	onSubmit,
	people,
	submitLabel,
	title,
}: ProductFormProps) {
	return (
		<form action={onSubmit} className="rounded-xl border border-stone-200 bg-white p-5" id={formId}>
			{title && <h3 className="mb-4 font-medium text-stone-700">{title}</h3>}
			<ProductBasicFields defaultValues={defaultValues} people={people} />
			<MarketplaceUrlFields defaultValues={defaultValues} />
			{!hideSubmit && (
				<ProductFormSubmit
					cancelLabel={cancelLabel}
					isPending={isPending}
					onCancel={onCancel}
					submitLabel={submitLabel}
				/>
			)}
		</form>
	);
}
