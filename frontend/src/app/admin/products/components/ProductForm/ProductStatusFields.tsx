import { Checkbox } from "./Checkbox";
import type { ProductFormProps } from "./types";

export function ProductStatusFields({ defaultValues }: Pick<ProductFormProps, "defaultValues">) {
	return (
		<div className="flex items-center gap-6">
			<label className="flex cursor-pointer items-center gap-2 text-sm text-stone-600" htmlFor="hidden">
				<Checkbox defaultChecked={defaultValues?.hidden} id="hidden" name="hidden" />
				Ocultar produto
			</label>
			<label className="flex cursor-pointer items-center gap-2 text-sm text-stone-600" htmlFor="sold">
				<Checkbox defaultChecked={defaultValues?.sold} id="sold" name="sold" />
				Vendido
			</label>
			<label className="flex cursor-pointer items-center gap-2 text-sm text-stone-600" htmlFor="negotiable">
				<Checkbox defaultChecked={defaultValues?.negotiable} id="negotiable" name="negotiable" />
				Negociável
			</label>
		</div>
	);
}
