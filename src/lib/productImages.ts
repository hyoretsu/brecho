interface ProductImageUrlInput {
	baseUrl: string | undefined;
	imageNumber: number;
	productId: string;
}

export function productImageUrl({ baseUrl, imageNumber, productId }: ProductImageUrlInput) {
	const normalizedBaseUrl = baseUrl?.replace(/\/+$/, "");
	if (!normalizedBaseUrl) return "";

	return `${normalizedBaseUrl}/${productId}/${imageNumber}.avif`;
}
