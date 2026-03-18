"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const transitionBase = "transition-all duration-700 ease-out";
const inViewStyles = "translate-y-0 opacity-100";
const outViewStyles = "translate-y-8 opacity-0";

export function OfferSection() {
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
			id='oferta'
			className='scroll-mt-20 border-t border-neutral-100 bg-white pt-24 pb-20 md:scroll-mt-18 md:py-28'
		>
			<div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
				<div
					className={`flex flex-col gap-2 pt-2 ${transitionBase} ${
						inView ? inViewStyles : outViewStyles
					}`}
					style={{ transitionDelay: "0ms" }}
				>
					<p className='text-sm font-semibold uppercase tracking-[0.22em] text-sky-600'>
						Oferta
					</p>
					<h2 className='text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl lg:text-4xl'>
						Domki Baltic Pearl
					</h2>
					<p className='mt-2 text-sm text-neutral-500 md:text-base'>
						10 komfortowo wyposażonych, dwupoziomowych domków z tarasem —
						idealnych na rodzinny wypoczynek nad Bałtykiem.
					</p>
				</div>

				<div className='mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
					<article
						className={`relative ${transitionBase} ${
							inView ? inViewStyles : outViewStyles
						}`}
						style={{ transitionDelay: "120ms" }}
					>
						<div className='pointer-events-none absolute -left-5 -top-5 -z-10 h-16 w-24 -rotate-6 rounded-2xl border border-dashed border-sky-200/80 bg-sky-50/50' />
						<div className='relative -rotate-1 rounded-3xl border border-neutral-200/80 bg-neutral-50/90 p-5 shadow-xl shadow-neutral-200/80 backdrop-blur-sm md:p-6'>
							<div className='relative overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200'>
								<Image
									src='/66620613_350468768964685_3543118594931949568_n.jpg'
									alt='Dwupoziomowe domki Baltic Pearl z tarasami'
									width={1100}
									height={700}
									className='h-56 w-full object-cover md:h-60'
									loading='lazy'
									sizes='(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
									quality={75}
								/>
								<div className='absolute bottom-3 left-3 rounded-full bg-neutral-900/70 px-3 py-1 text-xs font-medium text-neutral-50 backdrop-blur-sm'>
									10 domków · 50 m² każdy
								</div>
							</div>

							<h3 className='mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-sky-700'>
								Domki i układ
							</h3>
							<div className='mt-3 space-y-3 text-sm leading-relaxed text-neutral-700 md:text-[15px]'>
								<p>
									10 komfortowych, dwupoziomowych domków o powierzchni ok. 50 m²
									z prywatnym tarasem i osobnym wejściem.
								</p>
								<p>
									Parter: salon z aneksem kuchennym i jadalnią, łazienka oraz
									taras z meblami ogrodowymi.
								</p>
								<p>
									Piętro: dwie sypialnie — łóżko małżeńskie + łóżko piętrowe dla
									dwojga dzieci (lub 2 dorosłych).
								</p>
								<p className='font-medium text-neutral-900'>
									Do morza 850 m ścieżką pieszo–rowerową przez nadmorski lasek.
								</p>
							</div>
						</div>
					</article>

					<article
						className={`relative ${transitionBase} ${
							inView ? inViewStyles : outViewStyles
						}`}
						style={{ transitionDelay: "220ms" }}
					>
						<div className='pointer-events-none absolute -right-5 -top-5 -z-10 h-16 w-24 rotate-7 rounded-2xl border border-dashed border-sky-200/80 bg-sky-50/50' />
						<div className='relative rotate-1 rounded-3xl border border-neutral-200/80 bg-white p-5 shadow-xl shadow-neutral-200/80 backdrop-blur-sm md:p-6'>
							<div className='relative overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200'>
								<Image
									src='/_MG_0052_3_4_HDR.jpg'
									alt='Wnętrze domku i wyposażenie'
									width={1100}
									height={700}
									className='h-56 w-full object-cover md:h-60'
									loading='lazy'
									sizes='(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
									quality={75}
								/>
								<div className='absolute bottom-3 left-3 rounded-full bg-sky-600/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm'>
									Komfort na co dzień
								</div>
							</div>

							<h3 className='mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-sky-700'>
								Wyposażenie domków
							</h3>
							<ul className='mt-3 space-y-2.5 text-sm text-neutral-700 md:text-[15px]'>
								<li>
									• Kompletny aneks kuchenny: lodówka, indukcja, mikrofalówka,
									czajnik, zastawa i przybory kuchenne.
								</li>
								<li>• Sprzęt plażowy: parawan i leżak + komplet ręczników.</li>
								<li>
									• 2 TV LED (naziemna + satelitarna) oraz Wi‑Fi na terenie
									obiektu.
								</li>
								<li>• Obiekt ogrodzony, zamknięty i monitorowany 24h.</li>
							</ul>
						</div>
					</article>

					<article
						className={`relative ${transitionBase} ${
							inView ? inViewStyles : outViewStyles
						}`}
						style={{ transitionDelay: "320ms" }}
					>
						<div className='pointer-events-none absolute -right-5 -top-5 -z-10 h-16 w-24 rotate-7 rounded-2xl border border-dashed border-sky-200/80 bg-sky-50/50' />
						<div className='relative -rotate-1 rounded-3xl border border-sky-100 bg-sky-50/70 p-5 shadow-xl shadow-neutral-200/80 backdrop-blur-sm md:p-6'>
							<div className='relative overflow-hidden rounded-2xl border border-sky-100 bg-neutral-200'>
								<Image
									src='/IMG_8714.jpg'
									alt='Zabawa i rodzinny wypoczynek'
									width={1100}
									height={700}
									className='h-56 w-full object-cover md:h-60'
									loading='lazy'
									sizes='(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
									quality={75}
								/>
								<div className='absolute bottom-3 left-3 rounded-full bg-neutral-900/70 px-3 py-1 text-xs font-medium text-neutral-50 backdrop-blur-sm'>
									Dla rodzin
								</div>
							</div>

							<h3 className='mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-sky-800'>
								Z myślą o najmłodszych
							</h3>
							<div className='mt-3 space-y-3 text-sm text-neutral-800 md:text-[15px]'>
								<p>
									Na terenie Baltic Pearl jest nowoczesny plac zabaw, który
									gwarantuje dzieciom mnóstwo atrakcji.
								</p>
								<p>
									Na piętrze domków przygotowaliśmy pokój dopasowany do potrzeb
									dzieci: łóżko piętrowe, biurko i miejsce do zabawy.
								</p>
								<p>
									Na życzenie udostępniamy krzesełko do karmienia, łóżeczko
									turystyczne oraz gry planszowe.
								</p>
							</div>
						</div>
					</article>
				</div>
			</div>
		</section>
	);
}
