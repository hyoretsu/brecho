import type { ProductFormFieldProps } from "./types";

export function ProductFormField({ children, className, id, label }: ProductFormFieldProps) {
	return (
		<div className={className}>
			<label className="mb-1 block text-sm text-stone-600" htmlFor={id}>
				{label}
			</label>
			{children}
		</div>
	);
}
