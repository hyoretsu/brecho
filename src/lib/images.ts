import "server-only";

import sharp from "sharp";

export async function encodeAvif(file: File): Promise<Uint8Array> {
	const output = await sharp(Buffer.from(await file.arrayBuffer()))
		.rotate()
		.avif({
			effort: 4,
			quality: 50,
		})
		.toBuffer();

	return new Uint8Array(output);
}
