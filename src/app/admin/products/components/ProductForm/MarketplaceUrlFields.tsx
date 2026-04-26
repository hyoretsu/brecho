import Image from "next/image";
import { marketplaceIconUrl, marketplaceLabels, marketplaces } from "~/utils";
import { Checkbox } from "./Checkbox";
import type { ProductFormProps } from "./types";

export function MarketplaceUrlFields({ defaultValues }: Pick<ProductFormProps, "defaultValues">) {
	const whatsappUrl = defaultValues?.urls.find(url => url.marketplace === "whatsapp");
	const shouldIncludeWhatsapp = defaultValues === undefined || whatsappUrl !== undefined;

	return (
		<div className="mt-5 space-y-3">
			<h4 className="font-medium text-sm text-stone-600">Links de venda</h4>
			{marketplaces
				.filter(marketplace => marketplace !== "whatsapp")
				.map(marketplace => {
					const existing = defaultValues?.urls.find(url => url.marketplace === marketplace);
					const label = marketplaceLabels.get(marketplace)!;

					return (
						<div className="flex items-center gap-3" key={marketplace}>
							<label className="shrink-0" htmlFor={`${marketplace}_url`}>
								<Image
									alt={label}
									className="rounded"
									height={24}
									src={marketplaceIconUrl(marketplace)}
									title={label}
									unoptimized
									width={24}
								/>
							</label>
							<input
								className="flex-1 rounded-lg border border-stone-200 px-3 py-1.5 text-sm focus:border-stone-400 focus:outline-none"
								defaultValue={existing?.url ?? ""}
								id={`${marketplace}_url`}
								name={`${marketplace}_url`}
								placeholder={label}
							/>
						</div>
					);
				})}
			<label className="flex cursor-pointer items-center gap-3" htmlFor="whatsapp_enabled">
				<Image
					alt={marketplaceLabels.get("whatsapp")!}
					className="rounded"
					height={24}
					src={marketplaceIconUrl("whatsapp")}
					title={marketplaceLabels.get("whatsapp")!}
					unoptimized
					width={24}
				/>
				<Checkbox defaultChecked={shouldIncludeWhatsapp} id="whatsapp_enabled" name="whatsapp_enabled" />
				<span className="text-sm text-stone-600">Incluir WhatsApp</span>
			</label>
		</div>
	);
}
