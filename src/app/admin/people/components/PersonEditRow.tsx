"use client";

import { Check, X } from "lucide-react";
import { useId, useState } from "react";
import type { Person } from "~/lib/prisma";
import { formatPhone, maskPhone } from "~/utils";

interface PersonEditRowProps {
	error?: string;
	isPending: boolean;
	onCancel: () => void;
	onSubmit: (formData: FormData) => void;
	person: Person;
	productCount: number;
}

function getLastName({ fullName, name }: Pick<Person, "fullName" | "name">) {
	const firstNameLength = name.length;
	if (fullName.slice(0, firstNameLength) !== name) return "";

	return fullName.slice(firstNameLength).trimStart();
}

export function PersonEditRow({
	error,
	isPending,
	onCancel,
	onSubmit,
	person,
	productCount,
}: PersonEditRowProps) {
	const formId = useId();
	const [phone, setPhone] = useState(person.phoneNumber ? formatPhone(person.phoneNumber) : "");

	return (
		<tr className="border-stone-100 border-b bg-blue-50">
			<td className="px-4 py-2">
				<form action={onSubmit} id={formId}>
					<div className="grid grid-cols-2 gap-2">
						<input
							aria-label="Nome"
							className="w-full rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-800 focus:border-stone-400 focus:outline-none"
							defaultValue={person.name}
							name="name"
							required
						/>
						<input
							aria-label="Sobrenome"
							className="w-full rounded-lg border border-stone-200 bg-white px-3 py-1.5 font-medium text-sm text-stone-800 focus:border-stone-400 focus:outline-none"
							defaultValue={getLastName(person)}
							name="lastName"
							required
						/>
					</div>
					{error && <p className="mt-1 text-red-500 text-xs">{error}</p>}
				</form>
			</td>
			<td className="px-4 py-2">
				<input
					aria-label="Telefone"
					className="w-full rounded-lg border border-stone-200 bg-white px-3 py-1.5 font-mono text-sm text-stone-500 focus:border-stone-400 focus:outline-none"
					form={formId}
					name="phoneNumber"
					onChange={event => setPhone(maskPhone(event.target.value))}
					placeholder="(11) 99999-9999"
					value={phone}
				/>
			</td>
			<td className="whitespace-nowrap px-4 py-3 text-center text-sm text-stone-500">{productCount}</td>
			<td className="px-4 py-3">
				<div className="flex justify-start gap-2">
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
			</td>
		</tr>
	);
}
