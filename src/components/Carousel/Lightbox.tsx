"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

interface LightboxProps {
	images: string[];
	initialIndex: number;
	name: string;
	onClose: () => void;
}

export function Lightbox({ images, initialIndex, name, onClose }: LightboxProps) {
	const [index, setIndex] = useState(initialIndex);
	const [zoom, setZoom] = useState(1);
	const [offset, setOffset] = useState({ x: 0, y: 0 });
	const [isDragging, setIsDragging] = useState(false);
	const dragStart = useRef<{ ox: number; oy: number; x: number; y: number } | null>(null);
	const dialogRef = useRef<HTMLDialogElement>(null);
	const imageContainerRef = useRef<HTMLDivElement>(null);
	const multi = images.length > 1;

	const resetZoom = useCallback(() => {
		setZoom(1);
		setOffset({ x: 0, y: 0 });
	}, []);

	const prev = useCallback(() => {
		setIndex(i => (i - 1 + images.length) % images.length);
		resetZoom();
	}, [images.length, resetZoom]);

	const next = useCallback(() => {
		setIndex(i => (i + 1) % images.length);
		resetZoom();
	}, [images.length, resetZoom]);

	useEffect(() => {
		dialogRef.current?.showModal();
	}, []);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "ArrowLeft") prev();
			if (e.key === "ArrowRight") next();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [prev, next]);

	useEffect(() => {
		const el = imageContainerRef.current;
		if (!el) return;
		const onWheel = (e: WheelEvent) => {
			e.preventDefault();
			setZoom(z => {
				const zoomed = Math.min(4, Math.max(1, z - e.deltaY * 0.003));
				if (zoomed === 1) setOffset({ x: 0, y: 0 });
				return zoomed;
			});
		};
		el.addEventListener("wheel", onWheel, { passive: false });
		return () => el.removeEventListener("wheel", onWheel);
	}, []);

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
		<dialog
			className="m-0 h-screen max-h-none w-screen max-w-none border-0 bg-black/85 p-0"
			onCancel={onClose}
			ref={dialogRef}
		>
			<div className="relative flex h-full w-full items-center justify-center">
				<button
					aria-label="Fechar"
					className="absolute inset-0 cursor-default"
					onClick={onClose}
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
						alt={`${name} — foto ${index + 1}`}
						draggable={false}
						height={0}
						src={images[index]}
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
					onClick={onClose}
					type="button"
				>
					<X size={20} />
				</button>

				{multi && (
					<>
						<button
							className="absolute top-1/2 left-4 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/25"
							onClick={prev}
							type="button"
						>
							<ChevronLeft size={24} />
						</button>
						<button
							className="absolute top-1/2 right-4 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/25"
							onClick={next}
							type="button"
						>
							<ChevronRight size={24} />
						</button>

						<div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
							{images.map((src, i) => (
								<button
									className={`h-2 w-2 rounded-full transition-all ${i === index ? "scale-110 bg-white" : "bg-white/45"}`}
									key={src}
									onClick={() => {
										setIndex(i);
										resetZoom();
									}}
									type="button"
								/>
							))}
						</div>
					</>
				)}
			</div>
		</dialog>
	);
}
