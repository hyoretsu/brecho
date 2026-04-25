import { ProductsBadge, type ProductsBadgeProps } from "./ProductsBadge";
import { TitleSubtitle } from "./TitleSubtitle";

interface HeaderProps extends ProductsBadgeProps {}

export function Header({ productsN }: HeaderProps) {
	return (
		<header className="sticky top-0 z-20 border-stone-200 border-b bg-white shadow-sm">
			<div className="mx-auto flex max-w-5xl items-center px-5 py-4">
				<div className="flex items-center gap-3">
					<span className="cursor-default text-3xl leading-none">🛍️</span>

					<TitleSubtitle />
				</div>

				{productsN > 0 && <ProductsBadge productsN={productsN} />}
			</div>
		</header>
	);
}
