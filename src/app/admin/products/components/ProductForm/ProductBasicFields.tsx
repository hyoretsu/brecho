import { ProductFormField } from "./ProductFormField";
import { ProductStatusFields } from "./ProductStatusFields";
import type { ProductFormProps } from "./types";

export function ProductBasicFields({
	defaultValues,
	people,
}: Pick<ProductFormProps, "defaultValues" | "people">) {
	return (
		<div className="grid grid-cols-2 gap-4">
			<ProductFormField id="name" label="Nome *">
				<input
					className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
					defaultValue={defaultValues?.name}
					id="name"
					name="name"
					placeholder="Nome do produto"
					required
				/>
			</ProductFormField>

			<ProductFormField id="ownerId" label="Dono *">
				<select
					className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
					defaultValue={defaultValues?.ownerId ?? ""}
					id="ownerId"
					name="ownerId"
					required
				>
					<option value="">Selecione...</option>
					{people.map(person => (
						<option key={person.id} value={person.id}>
							{person.name}
						</option>
					))}
				</select>
			</ProductFormField>

			<ProductFormField id="price" label="Preço (R$) *">
				<input
					className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
					defaultValue={defaultValues?.price}
					id="price"
					min="0"
					name="price"
					placeholder="0"
					required
					type="number"
				/>
			</ProductFormField>

			<ProductFormField id="images" label="Nº de imagens *">
				<input
					className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
					defaultValue={defaultValues?.images}
					id="images"
					min="0"
					name="images"
					placeholder="0"
					required
					type="number"
				/>
			</ProductFormField>

			<ProductFormField className="col-span-2" id="description" label="Descrição">
				<textarea
					className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
					defaultValue={defaultValues?.description ?? ""}
					id="description"
					name="description"
					placeholder="Descrição detalhada do produto..."
					rows={3}
				/>
			</ProductFormField>

			<ProductFormField className="col-span-2" id="warning" label="Aviso">
				<input
					className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
					defaultValue={defaultValues?.warning ?? ""}
					id="warning"
					name="warning"
					placeholder="Ex: produto com defeito no botão de volume"
				/>
			</ProductFormField>

			<ProductStatusFields defaultValues={defaultValues} />
		</div>
	);
}
