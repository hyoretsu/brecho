"use client";

import { useState, useTransition } from "react";
import type { Person } from "~/lib/prisma";
import { deletePerson, updatePerson } from "../../actions";
import { PersonDisplayRow } from "./PersonDisplayRow";
import { PersonEditRow } from "./PersonEditRow";

interface PersonRowProps {
	isEditing: boolean;
	onCancelEdit: () => void;
	onEdit: () => void;
	person: Person;
	productCount: number;
}

export function PersonRow({ isEditing, onCancelEdit, onEdit, person, productCount }: PersonRowProps) {
	const [updateError, setUpdateError] = useState<string | null>(null);
	const [isPending, startTransition] = useTransition();

	const handleDelete = () => {
		if (!confirm(`Excluir "${person.fullName}"? Isso apagará todos os produtos relacionados.`)) return;
		startTransition(() => deletePerson(person.id));
	};

	const handleUpdate = (formData: FormData) => {
		setUpdateError(null);
		startTransition(async () => {
			const result = await updatePerson(person.id, formData);
			if (result?.error) {
				setUpdateError(result.error);
				return;
			}
			onCancelEdit();
		});
	};

	if (isEditing) {
		return (
			<PersonEditRow
				error={updateError ?? undefined}
				isPending={isPending}
				onCancel={onCancelEdit}
				onSubmit={handleUpdate}
				person={person}
				productCount={productCount}
			/>
		);
	}

	return (
		<PersonDisplayRow
			isPending={isPending}
			onDelete={handleDelete}
			onEdit={onEdit}
			person={person}
			productCount={productCount}
		/>
	);
}
