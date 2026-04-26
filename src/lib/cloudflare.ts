import "server-only";

export const purgeProductCdnCache = async (productId: string) => {
	const productPrefix = `${process.env.NEXT_PUBLIC_CDN_URL}/${productId}/`;
	const response = await fetch(
		`https://api.cloudflare.com/client/v4/zones/${process.env.CLOUDFLARE_ZONE_ID}/purge_cache`,
		{
			body: JSON.stringify({
				prefixes: [productPrefix],
			}),
			headers: {
				Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
				"Content-Type": "application/json",
			},
			method: "POST",
		},
	);

	if (!response.ok) {
		const body = await response.text();
		throw new Error(`Cloudflare cache purge failed with status ${response.status}: ${body}`);
	}
};
