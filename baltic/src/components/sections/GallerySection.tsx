"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type GalleryItem = {
	src: string;
	alt: string;
};

const HOMEPAGE_GALLERY_ITEMS: GalleryItem[] = [
	{ src: "/IMG_8733.jpg", alt: "Apartamenty Baltic – widok od frontu" },
	{
		src: "/66731257_702699600201105_4770915333856821248_n.jpg",
		alt: "Teren wokół budynku",
	},
	{ src: "/_MG_0034_5_6_HDR.jpg", alt: "Salon w apartamencie" },
	{ src: "/IMG_8738.jpg", alt: "Strefa wypoczynkowa" },
	{
		src: "/IMG_8714.jpg",
		alt: "Plac zabaw dla dzieci",
	},
	{ src: "/_MG_0004_5_6_HDR.jpg", alt: "Sypialnia w jasnej tonacji" },
	{ src: "/_MG_0052_3_4_HDR.jpg", alt: "Strefa jadalniana w domku" },
	{ src: "/IMG_8720.jpg", alt: "Widok na Baltic od strony ogrodu" },
];

export function GallerySection() {
	const sectionRef = useRef<HTMLElement | null>(null);
	const [inView, setInView] = useState(false);
	const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
	const pathname = usePathname();

	useEffect(() => {
		const el = sectionRef.current;
		if (!el) return;

		const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						setInView(true);
						observer.disconnect();
					}
				});
			},
			{
				threshold: isMobile ? 0.15 : 0.3,
			},
		);

		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (lightboxIndex === null) return;
		const original = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = original;
		};
	}, [lightboxIndex]);

	const isOnGalleryPage = pathname === "/galeria";

	return (
		<section
			ref={sectionRef}
			id='galeria'
			className='scroll-mt-24 border-t border-neutral-100 bg-neutral-50/80 py-20 md:py-28'
		>
			<div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
				<div
					className={`text-center ${inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} transition-all duration-700 ease-out`}
				>
					<p className='text-xs font-semibold uppercase tracking-[0.3em] text-sky-600'>
						Galeria
					</p>
					<h2 className='mt-3 text-balance text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl'>
						Zobacz Baltic w obiektywie
					</h2>
					<p className='mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-[15px]'>
						Kilka spokojnych kadrów, które pokazują budynek, wnętrza i miejsce
						do odpoczynku. Więcej zdjęć znajdziesz w pełnej galerii.
					</p>
				</div>

				<div
					className={`mt-10 space-y-4 ${inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} transition-all duration-700 ease-out`}
				>
					<div className='grid gap-4 md:grid-cols-3'>
						<button
							type='button'
							onClick={() => setLightboxIndex(0)}
							className='group relative overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-sm shadow-neutral-200/80 transition hover:-translate-y-1 hover:shadow-md md:col-span-2'
						>
							<div className='relative aspect-16/9 w-full'>
								<Image
									src={HOMEPAGE_GALLERY_ITEMS[0].src}
									alt={HOMEPAGE_GALLERY_ITEMS[0].alt}
									fill
									className='object-cover transition-transform duration-500 group-hover:scale-105'
									loading='lazy'
									sizes='(max-width: 768px) 100vw, 66vw'
									quality={75}
								/>
							</div>
							<div className='pointer-events-none absolute inset-x-4 bottom-4 text-xs text-neutral-50'>
								<span className='inline-flex items-center gap-2 rounded-full bg-neutral-900/70 px-3 py-1 backdrop-blur'>
									<span className='inline-block h-1.5 w-1.5 rounded-full bg-sky-400' />
									<span className='font-medium'>
										{HOMEPAGE_GALLERY_ITEMS[0].alt}
									</span>
								</span>
							</div>
						</button>

						<div className='grid gap-4 md:grid-rows-2'>
							{[1, 2].map((i) => (
								<button
									key={HOMEPAGE_GALLERY_ITEMS[i].src}
									type='button'
									onClick={() => setLightboxIndex(i)}
									className='group relative overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-sm shadow-neutral-200/80 transition hover:-translate-y-1 hover:shadow-md'
								>
									<div className='relative aspect-4/3 w-full'>
										<Image
											src={HOMEPAGE_GALLERY_ITEMS[i].src}
											alt={HOMEPAGE_GALLERY_ITEMS[i].alt}
											fill
											className='object-cover transition-transform duration-500 group-hover:scale-105'
											loading='lazy'
											sizes='(max-width: 768px) 100vw, 33vw'
											quality={75}
										/>
									</div>
									<div className='pointer-events-none absolute inset-x-3 bottom-3 text-[11px] text-neutral-50'>
										<span className='inline-flex items-center gap-2 rounded-full bg-neutral-900/70 px-2.5 py-1 backdrop-blur'>
											<span className='inline-block h-1.5 w-1.5 rounded-full bg-sky-400' />
											<span className='font-medium'>
												{HOMEPAGE_GALLERY_ITEMS[i].alt}
											</span>
										</span>
									</div>
								</button>
							))}
						</div>
					</div>

					<div className='grid gap-4 md:grid-cols-3'>
						{[3, 4, 5].map((i) => (
							<button
								key={HOMEPAGE_GALLERY_ITEMS[i].src}
								type='button'
								onClick={() => setLightboxIndex(i)}
								className='group relative overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-sm shadow-neutral-200/80 transition hover:-translate-y-1 hover:shadow-md'
							>
								<div className='relative aspect-4/3 w-full'>
									<Image
										src={HOMEPAGE_GALLERY_ITEMS[i].src}
										alt={HOMEPAGE_GALLERY_ITEMS[i].alt}
										fill
										className='object-cover transition-transform duration-500 group-hover:scale-105'
									/>
								</div>
								<div className='pointer-events-none absolute inset-x-3 bottom-3 text-[11px] text-neutral-50'>
									<span className='inline-flex items-center gap-2 rounded-full bg-neutral-900/70 px-2.5 py-1 backdrop-blur'>
										<span className='inline-block h-1.5 w-1.5 rounded-full bg-sky-400' />
										<span className='font-medium'>
											{HOMEPAGE_GALLERY_ITEMS[i].alt}
										</span>
									</span>
								</div>
							</button>
						))}
					</div>

					<div className='grid gap-4 md:grid-cols-2'>
						{[6, 7].map((i) => (
							<button
								key={HOMEPAGE_GALLERY_ITEMS[i].src}
								type='button'
								onClick={() => setLightboxIndex(i)}
								className='group relative overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-sm shadow-neutral-200/80 transition hover:-translate-y-1 hover:shadow-md'
							>
								<div className='relative aspect-4/3 w-full'>
									<Image
										src={HOMEPAGE_GALLERY_ITEMS[i].src}
										alt={HOMEPAGE_GALLERY_ITEMS[i].alt}
										fill
										className='object-cover transition-transform duration-500 group-hover:scale-105'
									/>
								</div>
								<div className='pointer-events-none absolute inset-x-3 bottom-3 text-[11px] text-neutral-50'>
									<span className='inline-flex items-center gap-2 rounded-full bg-neutral-900/70 px-2.5 py-1 backdrop-blur'>
										<span className='inline-block h-1.5 w-1.5 rounded-full bg-sky-400' />
										<span className='font-medium'>
											{HOMEPAGE_GALLERY_ITEMS[i].alt}
										</span>
									</span>
								</div>
							</button>
						))}
					</div>
				</div>

				<div
					className={`mt-10 flex justify-center ${inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} transition-all duration-700 ease-out`}
				>
					{isOnGalleryPage ? (
						<Link
							href='/#galeria'
							className='inline-flex items-center justify-center rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-800 transition hover:border-sky-500 hover:text-sky-700'
						>
							Powrót do strony głównej
						</Link>
					) : (
						<Link
							href='/galeria'
							className='inline-flex items-center justify-center rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-sky-600/40 transition hover:bg-sky-700'
						>
							Zobacz całą galerię
						</Link>
					)}
				</div>
			</div>

			{lightboxIndex !== null && (
				<div
					className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm'
					onClick={() => setLightboxIndex(null)}
				>
					<div
						className='relative max-h-[90vh] w-full max-w-4xl'
						onClick={(e) => e.stopPropagation()}
					>
						<Image
							src={HOMEPAGE_GALLERY_ITEMS[lightboxIndex].src}
							alt={HOMEPAGE_GALLERY_ITEMS[lightboxIndex].alt}
							width={1400}
							height={900}
							className='h-auto w-full max-h-[80vh] rounded-2xl object-contain'
							quality={75}
							priority
						/>
						<p className='mt-3 text-center text-sm text-neutral-100'>
							{HOMEPAGE_GALLERY_ITEMS[lightboxIndex].alt}
						</p>

						<button
							type='button'
							onClick={() => setLightboxIndex(null)}
							className='absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-100 hover:bg-black'
						>
							Zamknij
						</button>

						{HOMEPAGE_GALLERY_ITEMS.length > 1 && (
							<>
								<button
									type='button'
									onClick={() =>
										setLightboxIndex((prev) =>
											prev !== null
												? (prev - 1 + HOMEPAGE_GALLERY_ITEMS.length) %
													HOMEPAGE_GALLERY_ITEMS.length
												: 0,
										)
									}
									className='absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black'
								>
									‹
								</button>
								<button
									type='button'
									onClick={() =>
										setLightboxIndex((prev) =>
											prev !== null
												? (prev + 1) % HOMEPAGE_GALLERY_ITEMS.length
												: 0,
										)
									}
									className='absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black'
								>
									›
								</button>
							</>
						)}
					</div>
				</div>
			)}
		</section>
	);
}
