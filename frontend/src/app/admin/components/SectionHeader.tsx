interface SectionHeaderProps {
	actionLabel: string;
	description?: string;
	onAction: () => void;
	title: string;
}

export function SectionHeader({ actionLabel, description, onAction, title }: SectionHeaderProps) {
	return (
		<div className="flex items-center justify-between">
			<div>
				<h2 className="font-semibold text-lg text-stone-700">{title}</h2>
				{description && <p className="text-stone-400 text-xs">{description}</p>}
			</div>
			<button
				className="rounded-lg bg-stone-800 px-4 py-2 font-medium text-sm text-white transition-colors hover:bg-stone-700"
				onClick={onAction}
				type="button"
			>
				{actionLabel}
			</button>
		</div>
	);
}
