interface ProductImageUrlInput {
	imageNumber: number;
	productId: string;
}

export function productImageUrl({ imageNumber, productId }: ProductImageUrlInput) {
	return `${process.env.NEXT_PUBLIC_CDN_URL}/${productId}/${imageNumber}.avif`;
}
