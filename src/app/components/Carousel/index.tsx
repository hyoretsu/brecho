"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { Lightbox } from "./Lightbox";

interface CarouselProps {
	images: string[];
	name: string;
}

export function Carousel({ images, name }: CarouselProps) {
	const [current, setCurrent] = useState(0);
	const [loaded, setLoaded] = useState(() => new Set([0]));
	const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
	const multi = images.length > 1;

	const load = useCallback((i: number) => setLoaded(s => new Set(s).add(i)), []);

	const prev = useCallback(() => {
		setCurrent(i => {
			const next = (i - 1 + images.length) % images.length;
			load(next);
			return next;
		});
	}, [images.length, load]);

	const next = useCallback(() => {
		setCurrent(i => {
			const next = (i + 1) % images.length;
			load(next);
			return next;
		});
	}, [images.length, load]);

	return (
		<>
			<div className="relative aspect-4/3 overflow-hidden bg-stone-100">
				{images.map((src, i) =>
					loaded.has(i) ? (
						<Image
							alt={`${name} — foto ${i + 1}`}
							className={`absolute inset-0 h-full w-full cursor-zoom-in object-cover transition-opacity duration-300 ${i === current ? "opacity-100" : "pointer-events-none opacity-0"}`}
							key={src}
							onClick={() => setLightboxIndex(current)}
							src={src}
							unoptimized
						/>
					) : null,
				)}

				{multi && (
					<>
						<button
							className="absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer rounded-full bg-black/40 p-1 text-white transition-colors hover:bg-black/65"
							onClick={prev}
							type="button"
						>
							<ChevronLeft size={20} />
						</button>
						<button
							className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-full bg-black/40 p-1 text-white transition-colors hover:bg-black/65"
							onClick={next}
							type="button"
						>
							<ChevronRight size={20} />
						</button>

						<div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
							{images.map((src, i) => (
								<button
									className={`h-2 w-2 cursor-pointer rounded-full transition-all ${i === current ? "scale-110 bg-white" : "bg-white/45"}`}
									key={src}
									onClick={() => {
										setCurrent(i);
										load(i);
									}}
									type="button"
								/>
							))}
						</div>
					</>
				)}
			</div>

			{lightboxIndex !== null && (
				<Lightbox
					images={images}
					initialIndex={lightboxIndex}
					name={name}
					onClose={() => setLightboxIndex(null)}
				/>
			)}
		</>
	);
}
