import type { CheckboxProps } from "./types";

export function Checkbox({ defaultChecked, id, name }: CheckboxProps) {
	return (
		<span className="relative inline-flex">
			<input className="peer sr-only" defaultChecked={defaultChecked} id={id} name={name} type="checkbox" />
			<span
				aria-hidden="true"
				className="flex h-4 w-4 items-center justify-center rounded-[3px] border border-stone-300 bg-white transition-colors peer-checked:border-stone-700 peer-checked:bg-stone-700 peer-focus-visible:ring-2 peer-focus-visible:ring-stone-500 peer-focus-visible:ring-offset-1"
			>
				<svg
					aria-hidden="true"
					className="h-2.5 w-2.5"
					fill="none"
					stroke="white"
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={3}
					viewBox="0 0 24 24"
				>
					<path d="M5 13l4 4L19 7" />
				</svg>
			</span>
		</span>
	);
}
