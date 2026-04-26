"use client";

import { ArrowLeft, ArrowRight, GripVertical, RotateCcw, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import type { ChangeEvent, DragEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Lightbox } from "~/app/components/Carousel/Lightbox";
import { productImageUrl } from "~/lib/productImages";
import { cn } from "~/lib/utils";
import { ProductFormField } from "./ProductFormField";
import type { ProductFormProps } from "./types";

type ImageItem =
	| {
			id: string;
			imageNumber: number;
			kind: "current";
			src: string;
	  }
	| {
			file: File;
			id: string;
			kind: "new";
			url: string;
	  };

export function ProductImageField({ defaultValues }: Pick<ProductFormProps, "defaultValues">) {
	const inputRef = useRef<HTMLInputElement>(null);
	const selectedImageUrlsRef = useRef<string[]>([]);
	const [draggingImageId, setDraggingImageId] = useState<string | null>(null);
	const [removedImageNumbers, setRemovedImageNumbers] = useState<number[]>([]);
	const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
	const [images, setImages] = useState<ImageItem[]>(() =>
		defaultValues
			? Array.from({ length: defaultValues.images }, (_, index) => {
					const imageNumber = index + 1;

					return {
						id: `current-${imageNumber}`,
						imageNumber,
						kind: "current",
						src: productImageUrl({
							baseUrl: process.env.NEXT_PUBLIC_S3_URL,
							imageNumber,
							productId: defaultValues.id,
						}),
					};
				})
			: [],
	);
	const visibleImages = images.filter(
		image => image.kind === "new" || !removedImageNumbers.includes(image.imageNumber),
	);
	const lightboxImages = visibleImages.map(image => (image.kind === "current" ? image.src : image.url));
	const finalImageCount = visibleImages.length;

	useEffect(() => {
		return () => {
			for (const url of selectedImageUrlsRef.current) {
				URL.revokeObjectURL(url);
			}
		};
	}, []);

	const syncInputFiles = useCallback((files: File[]) => {
		if (!inputRef.current) return;

		const dataTransfer = new DataTransfer();
		for (const file of files) {
			dataTransfer.items.add(file);
		}
		inputRef.current.files = dataTransfer.files;
	}, []);

	useEffect(() => {
		syncInputFiles(images.filter(image => image.kind === "new").map(image => image.file));
	}, [images, syncInputFiles]);

	function appendSelectedImages(files: File[]) {
		const nextImages = files.map((file, index) => ({
			file,
			id: `new-${Date.now()}-${index}`,
			kind: "new" as const,
			url: URL.createObjectURL(file),
		}));

		selectedImageUrlsRef.current = [...selectedImageUrlsRef.current, ...nextImages.map(image => image.url)];
		setImages(currentImages => [...currentImages, ...nextImages]);
	}

	function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
		appendSelectedImages(Array.from(event.currentTarget.files ?? []));
	}

	function removeSelectedImage(imageId: string) {
		const image = images.find(image => image.id === imageId);
		if (image?.kind !== "new") return;

		URL.revokeObjectURL(image.url);
		setImages(currentImages => currentImages.filter(currentImage => currentImage.id !== imageId));
		selectedImageUrlsRef.current = selectedImageUrlsRef.current.filter(url => url !== image.url);
	}

	function removeCurrentImage(imageNumber: number) {
		setRemovedImageNumbers(numbers =>
			numbers.includes(imageNumber) ? numbers : [...numbers, imageNumber].sort((a, b) => a - b),
		);
	}

	function restoreCurrentImage(imageNumber: number) {
		setRemovedImageNumbers(numbers => numbers.filter(number => number !== imageNumber));
	}

	function moveImage(fromIndex: number, toIndex: number) {
		setImages(currentImages => {
			if (toIndex < 0 || toIndex >= currentImages.length) return currentImages;

			const nextImages = [...currentImages];
			const [image] = nextImages.splice(fromIndex, 1);
			nextImages.splice(toIndex, 0, image);

			return nextImages;
		});
	}

	function handleDragStart(event: DragEvent<HTMLLIElement>, imageId: string) {
		event.dataTransfer.effectAllowed = "move";
		event.dataTransfer.setData("text/plain", imageId);
		setDraggingImageId(imageId);
	}

	function handleDragOver(event: DragEvent<HTMLLIElement>) {
		event.preventDefault();
		event.dataTransfer.dropEffect = "move";
	}

	function handleDrop(event: DragEvent<HTMLLIElement>, targetImageId: string) {
		event.preventDefault();

		const sourceImageId = event.dataTransfer.getData("text/plain") || draggingImageId;
		if (!sourceImageId || sourceImageId === targetImageId) return;

		const sourceIndex = images.findIndex(image => image.id === sourceImageId);
		const targetIndex = images.findIndex(image => image.id === targetImageId);
		if (sourceIndex === -1 || targetIndex === -1) return;

		moveImage(sourceIndex, targetIndex);
		setDraggingImageId(null);
	}

	function openLightbox(imageId: string) {
		const index = visibleImages.findIndex(image => image.id === imageId);
		if (index === -1) return;

		setLightboxIndex(index);
	}

	return (
		<ProductFormField id="imageFiles" label="Imagens">
			<input
				accept="image/*"
				className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm file:mr-3 file:rounded file:border-0 file:bg-stone-100 file:px-2 file:py-1 file:text-stone-700 file:text-xs focus:border-stone-400 focus:outline-none"
				id="imageFiles"
				multiple
				name="imageFiles"
				onChange={handleImageChange}
				ref={inputRef}
				type="file"
			/>
			{removedImageNumbers.map(imageNumber => (
				<input key={imageNumber} name="removedImageNumbers" type="hidden" value={imageNumber} />
			))}
			{visibleImages.map(image => (
				<input
					key={image.id}
					name="imageOrder"
					type="hidden"
					value={image.kind === "current" ? `current:${image.imageNumber}` : "new"}
				/>
			))}
			{images.length > 0 && (
				<div className="mt-3 space-y-2">
					<ul className="grid grid-cols-3 gap-2">
						{images.map((image, index) => {
							const isCurrent = image.kind === "current";
							const isMarkedForRemoval = isCurrent && removedImageNumbers.includes(image.imageNumber);
							const label = isCurrent ? `foto ${image.imageNumber}` : `nova foto ${index + 1}`;

							return (
								<li
									className={cn(
										"group relative aspect-square overflow-hidden rounded-lg border bg-stone-100",
										isMarkedForRemoval && "border-red-300",
										!isMarkedForRemoval && isCurrent && "border-stone-200",
										!isMarkedForRemoval && image.kind === "new" && "border-emerald-200",
										draggingImageId === image.id && "opacity-50",
									)}
									draggable
									key={image.id}
									onDragEnd={() => setDraggingImageId(null)}
									onDragOver={handleDragOver}
									onDragStart={event => handleDragStart(event, image.id)}
									onDrop={event => handleDrop(event, image.id)}
								>
									<Image
										alt={`${defaultValues?.name ?? "Produto"} - ${label}`}
										className={cn(
											"h-full w-full object-cover transition",
											isMarkedForRemoval && "opacity-40 grayscale",
										)}
										fill
										src={image.kind === "current" ? image.src : image.url}
										unoptimized
									/>
									<button
										aria-label={`Ampliar ${label}`}
										className="absolute inset-0 z-10 flex cursor-zoom-in items-center justify-center bg-black/0 text-white opacity-0 transition focus-visible:bg-black/20 focus-visible:opacity-100 group-hover:bg-black/20 group-hover:opacity-100"
										onClick={() => openLightbox(image.id)}
										title="Ampliar"
										type="button"
									>
										<ZoomIn aria-hidden="true" size={22} />
									</button>
									{isMarkedForRemoval ? (
										<>
											<div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-red-600/90 px-2 py-1 text-center font-medium text-white text-xs">
												Deletando
											</div>
											<button
												aria-label={`Desfazer remoção da foto ${image.imageNumber}`}
												className="absolute top-1 right-1 z-20 inline-flex size-6 items-center justify-center rounded-full bg-white text-red-700 shadow-sm transition hover:bg-red-50"
												onClick={() => restoreCurrentImage(image.imageNumber)}
												title="Desfazer remoção"
												type="button"
											>
												<RotateCcw aria-hidden="true" size={14} />
											</button>
										</>
									) : (
										<button
											aria-label={`Remover ${label}`}
											className="absolute top-1 right-1 z-20 inline-flex size-6 items-center justify-center rounded-full bg-black/60 text-white opacity-90 transition hover:bg-black/80"
											onClick={() =>
												image.kind === "current"
													? removeCurrentImage(image.imageNumber)
													: removeSelectedImage(image.id)
											}
											title="Remover"
											type="button"
										>
											<X aria-hidden="true" size={14} />
										</button>
									)}
									<div className="absolute right-1 bottom-1 z-20 flex gap-1">
										<button
											aria-label={`Mover ${label} para a esquerda`}
											className="inline-flex size-6 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-35"
											disabled={index === 0}
											onClick={() => moveImage(index, index - 1)}
											title="Mover para esquerda"
											type="button"
										>
											<ArrowLeft aria-hidden="true" size={14} />
										</button>
										<button
											aria-label={`Mover ${label} para a direita`}
											className="inline-flex size-6 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-35"
											disabled={index === images.length - 1}
											onClick={() => moveImage(index, index + 1)}
											title="Mover para direita"
											type="button"
										>
											<ArrowRight aria-hidden="true" size={14} />
										</button>
									</div>
									<span
										className={cn(
											"pointer-events-none absolute left-1 z-20 rounded bg-black/60 px-1.5 py-0.5 text-white text-xs tabular-nums",
											isMarkedForRemoval ? "top-1" : "bottom-1",
										)}
									>
										{index + 1}
									</span>
									<div className="pointer-events-none absolute top-1 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/60 p-1 text-white">
										<GripVertical aria-hidden="true" size={14} />
									</div>
								</li>
							);
						})}
					</ul>
					<p className="text-stone-400 text-xs">
						{finalImageCount} {finalImageCount === 1 ? "imagem" : "imagens"}
					</p>
				</div>
			)}
			{lightboxIndex !== null && (
				<Lightbox
					images={lightboxImages}
					initialIndex={lightboxIndex}
					name={defaultValues?.name ?? "Produto"}
					onClose={() => setLightboxIndex(null)}
				/>
			)}
		</ProductFormField>
	);
}
