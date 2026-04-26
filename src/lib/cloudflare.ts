const CLOUDFLARE_API_BASE_URL = "https://api.cloudflare.com/client/v4";
const PRODUCT_CDN_BASE_URL = "https://b2.hyoretsu.com/brecho";

export async function purgeProductCdnCache(productId: string) {
	const zoneId = process.env.CLOUDFLARE_ZONE_ID;
	const apiToken = process.env.CLOUDFLARE_API_TOKEN;

	if (!zoneId || !apiToken) {
		return;
	}

	const productPrefix = `${PRODUCT_CDN_BASE_URL}/${productId}/`;
	const response = await fetch(`${CLOUDFLARE_API_BASE_URL}/zones/${zoneId}/purge_cache`, {
		body: JSON.stringify({
			prefixes: [productPrefix],
		}),
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiToken}`,
		},
		method: "POST",
	});

	if (!response.ok) {
		throw new Error(`Cloudflare cache purge failed with status ${response.status}`);
	}
}
