"use client";

import { useEffect, useRef, useState } from "react";

const transitionBase = "transition-all duration-700 ease-out";
const inViewStyles = "translate-y-0 opacity-100";
const outViewStyles = "translate-y-8 opacity-0";

export function PricingSection() {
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
			id='cennik'
			className='scroll-mt-18 border-t border-neutral-100 bg-white py-20 md:py-28'
		>
			<div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
				{/* Nagłówek */}
				<div
					className={`text-center ${transitionBase} ${
						inView ? inViewStyles : outViewStyles
					}`}
					style={{ transitionDelay: "0ms" }}
				>
					<p className='text-sm font-semibold uppercase tracking-[0.22em] text-sky-600'>
						Cennik
					</p>
					<h2 className='mt-2 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl'>
						Domki Baltic Pearl — ceny za dobę
					</h2>
					<p className='mt-3 text-sm text-neutral-500 md:text-[15px]'>
						Doba hotelowa zaczyna się o godzinie 16:00, a kończy o godzinie
						10:00 dnia następnego. W przypadku późniejszego przyjazdu prosimy o
						wcześniejszy kontakt.
					</p>
				</div>

				<div
					className={`mt-10 overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm ${transitionBase} ${
						inView ? inViewStyles : outViewStyles
					}`}
					style={{ transitionDelay: "120ms" }}
				>
					<table className='min-w-full border-collapse text-center text-sm text-neutral-800 md:text-[15px]'>
						<thead>
							<tr className='border-b border-neutral-200 bg-neutral-50/80'>
								<th className='px-4 py-3 font-medium'>
									27.04 – 04.05
									<br />
									04.06 – 07.06 (majówka, Boże Ciało)
								</th>
								<th className='px-4 py-3 font-medium'>05.05 – 21.06</th>
								<th className='px-4 py-3 font-medium'>22.06 – 07.07</th>
								<th className='px-4 py-3 font-medium'>08.07 – 24.08</th>
								<th className='px-4 py-3 font-medium'>25.08 – 04.09</th>
								<th className='px-4 py-3 font-medium'>od 04.09</th>
							</tr>
						</thead>
						<tbody>
							<tr className='border-b border-neutral-200'>
								<td className='px-4 py-4 font-semibold'>400 zł</td>
								<td className='px-4 py-4 font-semibold'>360 zł</td>
								<td className='px-4 py-4 font-semibold'>490 zł</td>
								<td className='px-4 py-4 font-semibold'>590 zł</td>
								<td className='px-4 py-4 font-semibold'>450 zł</td>
								<td className='px-4 py-4 font-semibold'>390 zł</td>
							</tr>
						</tbody>
					</table>
				</div>

				<div
					className={`mt-12 max-w-3xl space-y-2 text-xs leading-relaxed text-neutral-700 md:mt-14 md:text-sm ${transitionBase} ${
						inView ? inViewStyles : outViewStyles
					}`}
					style={{ transitionDelay: "260ms" }}
				>
					<p className='text-center text-[13px] font-medium text-neutral-500'>
						Ceny dotyczą doby pobytu za cały domek.
					</p>
					<p className='mt-4 font-semibold'>
						Cena dotyczy domku dla 4 osób. Możliwy pobyt większej liczby gości
						po uzgodnieniu dodatkowej opłaty.
					</p>
					<p>Parking bezpłatny, Wi‑Fi bezpłatne.</p>
					<p>
						Do ceny prosimy doliczyć opłatę klimatyczną do Urzędu Miasta w
						wysokości 6,30 PLN.
					</p>
					<p>Do ceny prosimy doliczyć usługę sprzątania 150 PLN.</p>
					<p>
						Warunkiem pełnej rezerwacji jest wpłata zadatku w terminie 3 dni od
						momentu rezerwacji.
					</p>
					<p>
						Nie dokonujemy zwrotu zadatku z tytułu rezygnacji z rezerwacji lub
						pobytu.
					</p>
					<p>
						Jeśli życzą sobie Państwo fakturę VAT, należy tę informację podać
						podczas rezerwacji przed wpłatą zadatku.
					</p>
				</div>
			</div>
		</section>
	);
}
