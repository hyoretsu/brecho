"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

interface CarouselProps {
	images: string[];
	name: string;
}

export function Carousel({ images, name }: CarouselProps) {
	const [current, setCurrent] = useState(0);
	const [lightboxIndex, setLightboxIndex] = useState(0);
	const [lightbox, setLightbox] = useState(false);
	const [zoom, setZoom] = useState(1);
	const [offset, setOffset] = useState({ x: 0, y: 0 });
	const [isDragging, setIsDragging] = useState(false);
	const dragStart = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
	const dialogRef = useRef<HTMLDialogElement>(null);
	const imageContainerRef = useRef<HTMLDivElement>(null);
	const multi = images.length > 1;

	const prev = useCallback(() => setCurrent(i => (i - 1 + images.length) % images.length), [images.length]);
	const next = useCallback(() => setCurrent(i => (i + 1) % images.length), [images.length]);
	const resetZoom = useCallback(() => {
		setZoom(1);
		setOffset({ x: 0, y: 0 });
	}, []);
	const lightboxPrev = useCallback(() => {
		setLightboxIndex(i => (i - 1 + images.length) % images.length);
		resetZoom();
	}, [images.length, resetZoom]);
	const lightboxNext = useCallback(() => {
		setLightboxIndex(i => (i + 1) % images.length);
		resetZoom();
	}, [images.length, resetZoom]);

	useEffect(() => {
		if (lightbox) {
			dialogRef.current?.showModal();
		} else {
			dialogRef.current?.close();
			resetZoom();
		}
	}, [lightbox, resetZoom]);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "ArrowLeft") lightboxPrev();
			if (e.key === "ArrowRight") lightboxNext();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [lightboxPrev, lightboxNext]);

	useEffect(() => {
		const el = imageContainerRef.current;
		if (!el || !lightbox) return;
		const onWheel = (e: WheelEvent) => {
			e.preventDefault();
			setZoom(z => {
				const next = Math.min(4, Math.max(1, z - e.deltaY * 0.003));
				if (next === 1) setOffset({ x: 0, y: 0 });
				return next;
			});
		};
		el.addEventListener("wheel", onWheel, { passive: false });
		return () => el.removeEventListener("wheel", onWheel);
	}, [lightbox]);

	const onMouseDown = (e: React.MouseEvent) => {
		if (zoom <= 1) return;
		e.preventDefault();
		setIsDragging(true);
		dragStart.current = { ox: offset.x, oy: offset.y, x: e.clientX, y: e.clientY };
	};
	const onMouseMove = (e: React.MouseEvent) => {
		if (!isDragging || !dragStart.current) return;
		setOffset({
			x: dragStart.current.ox + (e.clientX - dragStart.current.x),
			y: dragStart.current.oy + (e.clientY - dragStart.current.y),
		});
	};
	const onMouseUp = () => {
		setIsDragging(false);
		dragStart.current = null;
	};

	return (
		<>
			<div className="relative aspect-4/3 overflow-hidden bg-stone-100">
				{images.map((src, i) => (
					<Image
						alt={`${name} — foto ${i + 1}`}
						className={`absolute inset-0 h-full w-full cursor-zoom-in object-cover transition-opacity duration-300 ${i === current ? "opacity-100" : "pointer-events-none opacity-0"}`}
						key={src}
						loading="lazy"
						onClick={() => {
							setLightboxIndex(current);
							setLightbox(true);
						}}
						src={src}
						unoptimized
					/>
				))}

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
									onClick={() => setCurrent(i)}
									type="button"
								/>
							))}
						</div>
					</>
				)}
			</div>

			{/* dialog renders in the top layer via showModal(), escaping any ancestor overflow/transform */}
			<dialog
				className="m-0 h-screen max-h-none w-screen max-w-none border-0 bg-black/85 p-0"
				onCancel={() => setLightbox(false)}
				ref={dialogRef}
			>
				<div className="relative flex h-full w-full items-center justify-center">
					{/* Full-screen backdrop button — closes on click outside image */}
					<button
						aria-label="Fechar"
						className="absolute inset-0 cursor-default"
						onClick={() => setLightbox(false)}
						type="button"
					/>

					<div
						className="relative z-10 flex items-center justify-center"
						onMouseDown={onMouseDown}
						onMouseLeave={onMouseUp}
						onMouseMove={onMouseMove}
						onMouseUp={onMouseUp}
						ref={imageContainerRef}
						role="presentation"
						style={{ cursor: zoom > 1 ? (isDragging ? "grabbing" : "grab") : "default" }}
					>
						<Image
							alt={`${name} — foto ${lightboxIndex + 1}`}
							draggable={false}
							height={0}
							src={images[lightboxIndex]}
							style={{
								height: "auto",
								maxHeight: "90vh",
								maxWidth: "90vw",
								transform: `scale(${zoom}) translate(${offset.x / zoom}px, ${offset.y / zoom}px)`,
								transition: isDragging ? "none" : "transform 0.1s",
								width: "auto",
							}}
							unoptimized
							width={0}
						/>
					</div>

					<button
						className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/25"
						onClick={() => setLightbox(false)}
						type="button"
					>
						<X size={20} />
					</button>

					{multi && (
						<>
							<button
								className="absolute top-1/2 left-4 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/25"
								onClick={lightboxPrev}
								type="button"
							>
								<ChevronLeft size={24} />
							</button>
							<button
								className="absolute top-1/2 right-4 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/25"
								onClick={lightboxNext}
								type="button"
							>
								<ChevronRight size={24} />
							</button>

							<div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
								{images.map((src, i) => (
									<button
										className={`h-2 w-2 rounded-full transition-all ${i === lightboxIndex ? "scale-110 bg-white" : "bg-white/45"}`}
										key={src}
										onClick={() => setLightboxIndex(i)}
										type="button"
									/>
								))}
							</div>
						</>
					)}
				</div>
			</dialog>
		</>
	);
}
