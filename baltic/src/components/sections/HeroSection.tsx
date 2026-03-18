"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const SLIDES = [
	{
		src: "/IMG_8733.jpg",
		alt: "Plaża w Ustce",
	},
	{
		src: "/IMG_8738.jpg",
		alt: "Morze i plaża",
	},
	{
		src: "/479603578.jpg",
		alt: "Apartament nad morzem",
	},
];

export function HeroSection() {
	const [index, setIndex] = useState(0);
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		const t = setInterval(() => {
			setIndex((i) => (i + 1) % SLIDES.length);
		}, 5000);
		return () => clearInterval(t);
	}, []);

	useEffect(() => {
		const t = setTimeout(() => setMounted(true), 80);
		return () => clearTimeout(t);
	}, []);

	useEffect(() => {
		const el = document.getElementById("hero-lcp-server");
		if (el) el.hidden = true;
	}, []);

	const handleScrollToReservation = (
		event: React.MouseEvent<HTMLAnchorElement>,
	) => {
		event.preventDefault();
		const target = document.getElementById("kontakt");
		if (!target) return;

		const headerOffset = 64;
		const rect = target.getBoundingClientRect();
		const offset = rect.top + window.scrollY - headerOffset;

		window.scrollTo({
			top: offset,
			behavior: "smooth",
		});
	};

	return (
		<section
			id='home'
			className='relative z-10 h-screen overflow-hidden bg-neutral-900'
		>
			<div className='absolute inset-0'>
				{SLIDES.map((slide, i) => (
					<div
						key={slide.src}
						className={`absolute inset-0 transition-opacity duration-700 ease-out ${
							i === index ? "z-0 opacity-100" : "z-0 opacity-0"
						}`}
					>
						<Image
							src={slide.src}
							alt={slide.alt}
							fill
							className='object-cover'
							priority={i === 0}
							loading={i === 0 ? undefined : "lazy"}
							sizes='100vw'
							quality={i === 0 ? 80 : 75}
							unoptimized={i === 0}
						/>
						<div
							className='absolute inset-0 bg-neutral-900/40'
							aria-hidden
						/>
					</div>
				))}
			</div>

			<div
				className='pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.7),transparent_55%),linear-gradient(to_bottom,rgba(15,23,42,0.2),rgba(15,23,42,0.9))]'
				aria-hidden
			/>

			<div className='absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2'>
				{SLIDES.map((_, i) => (
					<button
						key={i}
						type='button'
						aria-label={`Slajd ${i + 1}`}
						onClick={() => setIndex(i)}
						className={`h-1.5 w-1.5 rounded-full transition-all ${
							i === index ? "w-6 bg-white" : "bg-white/50 hover:bg-white/80"
						}`}
					/>
				))}
			</div>

			<div className='relative z-20 flex h-full items-center px-4 pt-10 text-white sm:px-6 lg:px-10'>
				<div className='mx-auto flex w-full max-w-6xl flex-col gap-8 lg:flex-row lg:items-end'>
					<div className='max-w-xl'>
						<div
							className={`transition-all duration-700 ease-out ${
								mounted
									? "translate-y-0 opacity-100"
									: "translate-y-8 opacity-0"
							}`}
							style={{ transitionDelay: "0ms" }}
						>
							<Image
								src='/duze.svg'
								alt='Baltic Apartamenty Ustka'
								width={280}
								height={240}
								className='h-16 w-auto object-contain drop-shadow-lg sm:h-20 lg:h-24'
								priority
							/>
						</div>
						<p
							className={`mt-4 mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-sky-200/90 transition-all duration-700 ease-out ${
								mounted
									? "translate-y-0 opacity-100"
									: "translate-y-8 opacity-0"
							}`}
							style={{ transitionDelay: "80ms" }}
						>
							Apartamenty nad Bałtykiem
						</p>
						<h1
							className={`text-balance text-3xl font-semibold leading-tight tracking-tight drop-shadow-md transition-all duration-700 ease-out sm:text-4xl md:text-5xl ${
								mounted
									? "translate-y-0 opacity-100"
									: "translate-y-8 opacity-0"
							}`}
							style={{ transitionDelay: "160ms" }}
						>
							Witamy w{" "}
							<span className='text-sky-200'>
								Baltic Pearl Apartamenty w Ustce
							</span>
						</h1>
						<p
							className={`mt-4 max-w-lg text-sm leading-relaxed text-slate-100/90 transition-all duration-700 ease-out sm:text-base ${
								mounted
									? "translate-y-0 opacity-100"
									: "translate-y-8 opacity-0"
							}`}
							style={{ transitionDelay: "240ms" }}
						>
							Nowoczesne apartamenty kilka minut od plaży. Spokój, miękkie
							tekstury i widok na morze — idealne na weekend i dłuższy
							odpoczynek nad Bałtykiem.
						</p>
						<div
							className={`mt-8 flex flex-wrap items-center gap-4 transition-all duration-700 ease-out ${
								mounted
									? "translate-y-0 opacity-100"
									: "translate-y-8 opacity-0"
							}`}
							style={{ transitionDelay: "340ms" }}
						>
							<a
								href='#kontakt'
								onClick={handleScrollToReservation}
								className='inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-neutral-900 shadow-sm shadow-black/20 transition hover:bg-sky-50'
							>
								Sprawdź dostępność
							</a>
							<a
								href='#oferta'
								className='inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-medium text-slate-50/90 backdrop-blur-sm transition hover:border-sky-200 hover:text-white'
							>
								Zobacz ofertę
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
