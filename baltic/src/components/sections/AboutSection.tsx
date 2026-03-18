"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const HIGHLIGHTS = [
	"Latarnia morska",
	"Domki rybackie",
	"Kamieniczki XIX/XX w.",
	"Port u ujścia Słupi",
	"Dzielnica willowa",
	"Dom Pracy Twórczej 1890",
	"Promenada Nadmorska",
	"Pomnik syrenki",
];

const transitionBase = "transition-all duration-700 ease-out";
const inViewStyles = "translate-y-0 opacity-100";
const outViewStyles = "translate-y-8 opacity-0";

export function AboutSection() {
	const sectionRef = useRef<HTMLElement>(null);
	const [inView, setInView] = useState(false);

	useEffect(() => {
		const el = sectionRef.current;
		if (!el) return;

		const isMobile = window.innerWidth < 768;
		const threshold = isMobile ? 0.15 : 0.3;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) setInView(true);
			},
			{ threshold, rootMargin: "0px 0px -40px 0px" },
		);

		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	return (
		<section
			ref={sectionRef}
			id='o-nas'
			className='scroll-mt-18 border-t border-neutral-100 bg-neutral-50/80 py-20 md:py-28'
		>
			<div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
				<div
					className={`flex items-start gap-4 ${transitionBase} ${
						inView ? inViewStyles : outViewStyles
					}`}
					style={{ transitionDelay: "0ms" }}
				>
					<span
						className='mt-1.5 hidden h-12 w-1 shrink-0 rounded-full bg-sky-500 md:block'
						aria-hidden
					/>
					<div>
						<p className='text-sm font-semibold uppercase tracking-[0.2em] text-sky-600'>
							O nas
						</p>
						<h2 className='mt-2 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl lg:text-4xl'>
							Baltic Pearl w Ustce
						</h2>
						<p className='mt-2 text-base text-neutral-500'>
							Uzdrowisko nad Bałtykiem
						</p>
					</div>
				</div>

				<div className='mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,0.45fr)] lg:gap-16 lg:items-start'>
					<div
						className={`space-y-8 ${transitionBase} ${
							inView ? inViewStyles : outViewStyles
						}`}
						style={{ transitionDelay: "100ms" }}
					>
						<div className='relative aspect-4/3 overflow-hidden rounded-2xl bg-neutral-200 shadow-lg shadow-neutral-200/80'>
							<Image
								src='/479603578.jpg'
								alt='Ustka — wybrzeże i latarnia'
								fill
								loading='lazy'
								sizes='(max-width: 1024px) 100vw, 55vw'
								quality={75}
								className='object-cover'
							/>
							<div
								className='absolute inset-0 bg-linear-to-t from-neutral-900/40 via-transparent to-transparent'
								aria-hidden
							/>
						</div>

						<div className='space-y-5 text-neutral-600'>
							<p className='text-lg leading-relaxed md:text-base'>
								Ustka jest znanym nadbałtyckim kurortem z dwoma strzeżonymi
								kąpieliskami. To urocze miasteczko charakteryzuje klimat o
								właściwościach leczniczych, z tego tytułu zyskało miano
								uzdrowiska.
							</p>
							<p className='leading-relaxed'>
								Liczne zabytki i atrakcje turystyczne Ustki składają się na
								wyjątkową i niepowtarzalną atmosferę tej miejscowości.
							</p>
						</div>
					</div>
					<div
						className={`space-y-8 ${transitionBase} ${
							inView ? inViewStyles : outViewStyles
						}`}
						style={{ transitionDelay: "200ms" }}
					>
						<div className='rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-sm md:p-8'>
							<h3 className='text-sm font-semibold uppercase tracking-widest text-sky-600'>
								Atrakcje i zabytki
							</h3>
							<ul className='mt-4 flex flex-wrap gap-2'>
								{HIGHLIGHTS.map((item) => (
									<li key={item}>
										<span className='inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1.5 text-sm font-medium text-sky-800'>
											{item}
										</span>
									</li>
								))}
							</ul>
						</div>

						<div className='relative aspect-3/4 overflow-hidden rounded-2xl bg-neutral-200 shadow-lg shadow-neutral-200/80'>
							<Image
								src='/146131541.jpg'
								alt='Promenada i morze w Ustce'
								fill
								loading='lazy'
								sizes='(max-width: 1024px) 100vw, 45vw'
								quality={75}
								className='object-cover'
							/>
							<div
								className='absolute inset-0 bg-linear-to-t from-neutral-900/30 to-transparent'
								aria-hidden
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
