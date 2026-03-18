"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const transitionBase = "transition-all duration-700 ease-out";
const inViewStyles = "translate-y-0 opacity-100";
const outViewStyles = "translate-y-8 opacity-100";

const BUILDING_IMAGES: string[] = [
	"/IMG_8733.jpg",
	"/66620613_350468768964685_3543118594931949568_n.jpg",
	"/IMG_8735.jpg",
	"/IMG_8738.jpg",
	"/66421674_894798634214032_4777406764607864832_n-1.jpg",
	"/66578167_484239095659083_7238395133698244608_n.jpg",
	"/67231056_2344132318985707_2350787780382031872_n-1.jpg",
	"/65018536_386665031957292_3271523597780254720_n.jpg",
	"/IMG_8724.jpg",
	"/IMG_8726.jpg",
	"/IMG_8728.jpg",
];

const INTERIOR_IMAGES: string[] = [
	"/_MG_0088_89_90_HDR.jpg",
	"/_MG_0091_2_3_HDR.jpg",
	"/_MG_0046_7_8_HDR.jpg",
	"/_MG_0052_3_4_HDR.jpg",
	"/_MG_0043_4_5_HDR.jpg",
	"/_MG_0034_5_6_HDR.jpg",
	"/_MG_0001_2_3_HDR.jpg",
	"/_MG_0004_5_6_HDR.jpg",
	"/_MG_0010_1_2_HDR.jpg",
	"/_MG_0013_4_5_HDR.jpg",
	"/_MG_0031_2_3_HDR.jpg",
	"/_MG_0055_6_7_HDR.jpg",
];

const PLAYGROUND_IMAGES: string[] = [
	"/IMG_8712.jpg",
	"/IMG_8715.jpg",
	"/IMG_8718.jpg",
	"/IMG_8719.jpg",
	"/66463031_2297155406987491_6027018510012514304_n.jpg",
	"/66644269_388697875088299_8935592039563657216_n.jpg",
	"/66256824_2070553393241636_8858784976200531968_n.jpg",
];

type GalleryGroupId = "building" | "interior" | "playground";

type LightboxState = {
	group: GalleryGroupId;
	index: number;
} | null;

function getGroupArray(group: GalleryGroupId): string[] {
	if (group === "building") return BUILDING_IMAGES;
	if (group === "interior") return INTERIOR_IMAGES;
	return PLAYGROUND_IMAGES;
}

type GroupSectionProps = {
	title: string;
	description: string;
	images: string[];
	onOpen: (index: number) => void;
	delayMs: number;
};

function GroupSection({
	title,
	description,
	images,
	onOpen,
	delayMs,
}: GroupSectionProps) {
	const ref = useRef<HTMLDivElement | null>(null);
	const [inView, setInView] = useState(false);

	useEffect(() => {
		const el = ref.current;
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

	return (
		<section
			ref={ref}
			className={`border-t border-neutral-100 pt-12 ${transitionBase} ${
				inView ? inViewStyles : outViewStyles
			}`}
			style={{ transitionDelay: inView ? `${delayMs}ms` : "0ms" }}
		>
			<div className='flex items-end justify-between gap-4'>
				<div>
					<h3 className='text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl'>
						{title}
					</h3>
					<p className='mt-2 text-sm leading-relaxed text-neutral-600'>
						{description}
					</p>
				</div>
			</div>

			<div className='mt-6 grid gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
				{images.map((src, index) => (
					<button
						key={src + index}
						type='button'
						onClick={() => onOpen(index)}
						className='group relative overflow-hidden rounded-2xl bg-neutral-200 shadow-sm transition hover:shadow-md'
					>
						<div className='relative h-40 w-full sm:h-44 md:h-40'>
							<Image
								src={src}
								alt={title}
								fill
								className='object-cover transition-transform duration-500 group-hover:scale-105'
								loading='lazy'
								sizes='(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw'
								quality={75}
							/>
						</div>
					</button>
				))}
			</div>
		</section>
	);
}

export function FullGallerySection() {
	const sectionRef = useRef<HTMLElement | null>(null);
	const [inView, setInView] = useState(false);
	const [lightbox, setLightbox] = useState<LightboxState>(null);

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
		if (!lightbox) return;
		const original = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = original;
		};
	}, [lightbox]);

	const handlePrev = () => {
		if (!lightbox) return;
		const arr = getGroupArray(lightbox.group);
		setLightbox({
			group: lightbox.group,
			index: (lightbox.index - 1 + arr.length) % arr.length,
		});
	};

	const handleNext = () => {
		if (!lightbox) return;
		const arr = getGroupArray(lightbox.group);
		setLightbox({
			group: lightbox.group,
			index: (lightbox.index + 1) % arr.length,
		});
	};

	const currentImage =
		lightbox && getGroupArray(lightbox.group)[lightbox.index];

	return (
		<section
			ref={sectionRef}
			className='scroll-mt-24 bg-neutral-50/60 pt-[7rem]  md:pt-[8rem] md:pb-12'
		>
			<div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
				<div
					className={`max-w-2xl ${transitionBase} ${
						inView ? inViewStyles : outViewStyles
					}`}
				>
					<p className='text-xs font-semibold uppercase tracking-[0.3em] text-sky-600'>
						Pełna galeria
					</p>
					<h1 className='mt-3 text-balance text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl'>
						Baltic Apartamenty w obiektywie
					</h1>
					<p className='mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base'>
						Przejdź przez zdjęcia budynku i ogrodu, zajrzyj do wnętrz
						apartamentów i zobacz przestrzeń przygotowaną dla najmłodszych
						gości.
					</p>
				</div>

				<GroupSection
					title='Budynek i otoczenie'
					description='Elewacja, ogród i przestrzeń wokół apartamentów, w tym miejsca do odpoczynku na świeżym powietrzu.'
					images={BUILDING_IMAGES}
					onOpen={(index) => setLightbox({ group: "building", index })}
					delayMs={80}
				/>

				<GroupSection
					title='Wnętrza apartamentów'
					description='Jasne, wygodne wnętrza z pełnym wyposażeniem – salon, aneks kuchenny, sypialnie oraz łazienka.'
					images={INTERIOR_IMAGES}
					onOpen={(index) => setLightbox({ group: "interior", index })}
					delayMs={160}
				/>

				<GroupSection
					title='Plac zabaw i strefa dla dzieci'
					description='Bezpieczna przestrzeń na świeżym powietrzu, w której dzieci mogą się bawić, a rodzice odpocząć z kawą.'
					images={PLAYGROUND_IMAGES}
					onOpen={(index) => setLightbox({ group: "playground", index })}
					delayMs={240}
				/>
			</div>

			{lightbox && currentImage && (
				<div
					className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm'
					onClick={() => setLightbox(null)}
				>
					<div
						className='relative max-h-[90vh] w-full max-w-5xl'
						onClick={(e) => e.stopPropagation()}
					>
						<Image
							src={currentImage}
							alt='Zdjęcie z galerii Baltic Apartamenty'
							width={1600}
							height={1000}
							className='h-auto w-full max-h-[80vh] rounded-2xl object-contain'
							quality={75}
							priority
						/>

						<button
							type='button'
							onClick={() => setLightbox(null)}
							className='absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-100 hover:bg-black'
						>
							Zamknij
						</button>

						<button
							type='button'
							onClick={handlePrev}
							className='absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black'
						>
							‹
						</button>
						<button
							type='button'
							onClick={handleNext}
							className='absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black'
						>
							›
						</button>
					</div>
				</div>
			)}
		</section>
	);
}
