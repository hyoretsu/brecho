export interface ProductCardTitleProps {
	title: string;
}

export function ProductCardTitle({ title }: ProductCardTitleProps) {
	return <h2 className="font-semibold text-stone-800 leading-snug">{title}</h2>;
}
