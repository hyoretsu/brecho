import type { Person } from "~/lib/prisma";
import { AdminEmptyState } from "../../components/AdminEmptyState";
import { PersonRow } from "./PersonRow";

interface PeopleTableProps {
	editingId: string | null;
	onCancelEdit: () => void;
	onEdit: (id: string) => void;
	people: Person[];
	productCountsByOwnerId: Record<string, number>;
}

export function PeopleTable({
	editingId,
	onCancelEdit,
	onEdit,
	people,
	productCountsByOwnerId,
}: PeopleTableProps) {
	return (
		<div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
			{people.length === 0 ? (
				<AdminEmptyState>Nenhuma pessoa cadastrada.</AdminEmptyState>
			) : (
				<table className="w-full">
					<colgroup>
						<col />
						<col className="w-44" />
						<col className="w-24" />
						<col className="w-20" />
					</colgroup>
					<thead>
						<tr className="border-stone-100 border-b bg-stone-50 text-left text-stone-500 text-xs">
							<th className="px-4 py-3 font-medium">Nome</th>
							<th className="whitespace-nowrap px-4 py-3 font-medium">Telefone</th>
							<th className="whitespace-nowrap px-4 py-3 text-center font-medium">Produtos</th>
							<th className="whitespace-nowrap px-4 py-3 font-medium">Ações</th>
						</tr>
					</thead>
					<tbody>
						{people.map(person => (
							<PersonRow
								isEditing={editingId === person.id}
								key={person.id}
								onCancelEdit={onCancelEdit}
								onEdit={() => onEdit(person.id)}
								person={person}
								productCount={productCountsByOwnerId[person.id] ?? 0}
							/>
						))}
					</tbody>
				</table>
			)}
		</div>
	);
}
