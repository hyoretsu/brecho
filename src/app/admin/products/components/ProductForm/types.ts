import type { ReactNode } from "react";
import type { Person, Product } from "~/lib/prisma";

export interface ProductFormProps {
	cancelLabel?: string;
	defaultValues?: Product;
	formId?: string;
	hideSubmit?: boolean;
	isPending: boolean;
	onCancel?: () => void;
	onSubmit: (formData: FormData) => void;
	people: Person[];
	submitLabel: string;
	title: string;
}

export interface CheckboxProps {
	defaultChecked?: boolean;
	id: string;
	name: string;
}

export interface ProductFormFieldProps {
	children: ReactNode;
	className?: string;
	id: string;
	label: string;
}
