import { Pencil, Trash2 } from "lucide-react";
import type { Person } from "~/lib/prisma";
import { formatPhone } from "~/utils";

interface PersonDisplayRowProps {
	isPending: boolean;
	onDelete: () => void;
	onEdit: () => void;
	person: Person;
	productCount: number;
}

export function PersonDisplayRow({
	isPending,
	onDelete,
	onEdit,
	person,
	productCount,
}: PersonDisplayRowProps) {
	return (
		<tr className="border-stone-100 border-b last:border-0 hover:bg-stone-50">
			<td className="px-4 py-2">
				<div className="rounded-lg border border-transparent px-3 py-1.5 font-medium text-sm text-stone-800">
					{person.fullName}
				</div>
			</td>
			<td className="whitespace-nowrap px-4 py-2">
				<div className="rounded-lg border border-transparent px-3 py-1.5 font-mono text-sm text-stone-500">
					{person.phoneNumber ? formatPhone(person.phoneNumber) : "—"}
				</div>
			</td>
			<td className="whitespace-nowrap px-4 py-3 text-center text-sm text-stone-500">{productCount}</td>
			<td className="px-4 py-3">
				<div className="flex justify-start gap-2">
					<button
						aria-label={`Editar ${person.fullName}`}
						className="inline-flex size-7 items-center justify-center rounded border border-stone-200 text-stone-600 hover:bg-stone-50"
						onClick={onEdit}
						title="Editar"
						type="button"
					>
						<Pencil aria-hidden="true" size={14} />
					</button>
					<button
						aria-label={`Excluir ${person.fullName}`}
						className="inline-flex size-7 items-center justify-center rounded border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-50"
						disabled={isPending}
						onClick={onDelete}
						title="Excluir"
						type="button"
					>
						<Trash2 aria-hidden="true" size={14} />
					</button>
				</div>
			</td>
		</tr>
	);
}
