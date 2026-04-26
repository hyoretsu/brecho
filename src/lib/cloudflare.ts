import "server-only";

export async function purgeProductCdnCache(productId: string) {
	const zoneId = process.env.CLOUDFLARE_ZONE_ID;
	const apiToken = process.env.CLOUDFLARE_API_TOKEN;
	const cdnBaseUrl = process.env.NEXT_PUBLIC_CDN_URL;

	if (!zoneId || !apiToken || !cdnBaseUrl) {
		return;
	}

	const normalizedCdnBaseUrl = cdnBaseUrl.replace(/\/$/, "");
	const productPrefix = `${normalizedCdnBaseUrl}/${productId}/`;
	const response = await fetch(`https://api.cloudflare.com/client/v4/zones/${zoneId}/purge_cache`, {
		body: JSON.stringify({
			prefixes: [productPrefix],
		}),
		headers: {
			Authorization: `Bearer ${apiToken}`,
			"Content-Type": "application/json",
		},
		method: "POST",
	});

	if (!response.ok) {
		const body = await response.text();
		throw new Error(`Cloudflare cache purge failed with status ${response.status}: ${body}`);
	}
}
