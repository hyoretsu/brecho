export interface ProductCardWarningProps {
	warning: string;
}

export function ProductCardWarning({ warning }: ProductCardWarningProps) {
	return (
		<div className="flex gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-800 text-xs leading-relaxed">
			<span className="mt-px shrink-0">⚠️</span>

			<p>{warning}</p>
		</div>
	);
}
