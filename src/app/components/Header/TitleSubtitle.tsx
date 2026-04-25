import { siteName } from "@app/constants";

export function TitleSubtitle() {
	return (
		<div>
			<h1 className="font-bold text-lg text-stone-800 leading-tight">{siteName}</h1>

			<p className="text-stone-400 text-xs">Itens disponíveis para venda</p>
		</div>
	);
}
