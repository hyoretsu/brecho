"use client";

import { useState } from "react";

interface ExpandableDescriptionProps {
	description: string;
}

export function ExpandableDescription({ description }: ExpandableDescriptionProps) {
	const [expanded, setExpanded] = useState(false);
	const longDesc = description.length > 120;

	return (
		<div className="flex-1">
			<p
				className={`whitespace-pre-line text-sm text-stone-500 leading-relaxed ${!expanded ? "line-clamp-3" : ""}`}
			>
				{description}
			</p>
			{longDesc && (
				<button
					className="mt-1 text-stone-400 text-xs transition-colors hover:text-stone-600"
					onClick={() => setExpanded(e => !e)}
					type="button"
				>
					{expanded ? "Ver menos ↑" : "Ver mais ↓"}
				</button>
			)}
		</div>
	);
}
