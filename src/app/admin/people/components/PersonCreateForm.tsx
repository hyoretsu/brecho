"use client";

import { useRef, useState, useTransition } from "react";
import { maskPhone } from "~/utils";
import { createPerson } from "../../actions";

interface PersonCreateFormProps {
	onCreated: () => void;
}

export function PersonCreateForm({ onCreated }: PersonCreateFormProps) {
	const [phone, setPhone] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [isPending, startTransition] = useTransition();
	const formRef = useRef<HTMLFormElement>(null);

	const handleCreate = (formData: FormData) => {
		setError(null);
		startTransition(async () => {
			const result = await createPerson(formData);
			if (result?.error) {
				setError(result.error);
				return;
			}
			formRef.current?.reset();
			setPhone("");
			onCreated();
		});
	};

	return (
		<form action={handleCreate} className="rounded-xl border border-stone-200 bg-white p-5" ref={formRef}>
			<h3 className="mb-4 font-medium text-stone-700">Nova Pessoa</h3>
			<div className="grid grid-cols-3 gap-4">
				<div>
					<label className="mb-1 block text-sm text-stone-600" htmlFor="name">
						Nome *
					</label>
					<input
						className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
						id="name"
						name="name"
						required
					/>
				</div>
				<div>
					<label className="mb-1 block text-sm text-stone-600" htmlFor="lastName">
						Sobrenome *
					</label>
					<input
						className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
						id="lastName"
						name="lastName"
						required
					/>
				</div>
				<div>
					<label className="mb-1 block text-sm text-stone-600" htmlFor="phoneNumber">
						Telefone (WhatsApp)
					</label>
					<input
						className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
						id="phoneNumber"
						name="phoneNumber"
						onChange={event => setPhone(maskPhone(event.target.value))}
						placeholder="(11) 99999-9999"
						value={phone}
					/>
				</div>
			</div>
			<div className="mt-4 flex items-center justify-end gap-3">
				{error && <p className="text-red-500 text-sm">{error}</p>}
				<button
					className="rounded-lg bg-stone-800 px-4 py-2 font-medium text-sm text-white transition-colors hover:bg-stone-700 disabled:opacity-50"
					disabled={isPending}
					type="submit"
				>
					{isPending ? "Salvando..." : "Criar Pessoa"}
				</button>
			</div>
		</form>
	);
}
