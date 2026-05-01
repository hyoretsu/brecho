"use client";

import { useState } from "react";
import type { Person } from "sql/types";
import { SectionHeader } from "../../components/SectionHeader";
import { PeopleTable } from "./PeopleTable";
import { PersonCreateForm } from "./PersonCreateForm";

interface PeopleSectionProps {
	people: Person[];
	productCountsByOwnerId: Record<string, number>;
}

export function PeopleSection({ people, productCountsByOwnerId }: PeopleSectionProps) {
	const [editingId, setEditingId] = useState<string | null>(null);
	const [showForm, setShowForm] = useState(false);

	return (
		<div className="space-y-4">
			<SectionHeader
				actionLabel={showForm ? "Cancelar" : "+ Adicionar"}
				onAction={() => setShowForm(v => !v)}
				title={`Pessoas (${people.length})`}
			/>

			{showForm && <PersonCreateForm onCreated={() => setShowForm(false)} />}

			<PeopleTable
				editingId={editingId}
				onCancelEdit={() => setEditingId(null)}
				onEdit={setEditingId}
				people={people}
				productCountsByOwnerId={productCountsByOwnerId}
			/>
		</div>
	);
}
