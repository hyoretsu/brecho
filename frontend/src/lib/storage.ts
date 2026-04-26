import "server-only";

export const client = new Bun.S3Client();

export const productImageKey = (productId: string, imageNumber: number) => {
	return `${productId}/${imageNumber}.avif`;
};

const productImagePrefix = (productId: string) => `${productId}/`;

export async function readProductImage(productId: string, imageNumber: number) {
	const body = await client.file(productImageKey(productId, imageNumber)).arrayBuffer();

	return new Uint8Array(body);
}

type UploadProductImage = (input: {
	body: Uint8Array;
	imageNumber: number;
	productId: string;
}) => Promise<void>;

export const uploadProductImage: UploadProductImage = async ({ body, imageNumber, productId }) => {
	await client.write(productImageKey(productId, imageNumber), body, {
		type: "image/avif",
	});
};

export async function deleteProductImages(productId: string) {
	const prefix = productImagePrefix(productId);
	let continuationToken: string | undefined;

	do {
		const response = await client.list({ continuationToken, prefix });
		const keys = response.contents?.map(object => object.key) ?? [];

		await Promise.all(keys.map(key => client.delete(key)));
		continuationToken = response.isTruncated ? response.nextContinuationToken : undefined;
	} while (continuationToken);
}
