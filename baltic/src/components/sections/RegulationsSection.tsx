"use client";

import { useEffect, useRef, useState } from "react";

const transitionBase = "transition-all duration-700 ease-out";
const inViewStyles = "translate-y-0 opacity-100";
const outViewStyles = "translate-y-8 opacity-0";

export function RegulationsSection() {
	const sectionRef = useRef<HTMLElement>(null);
	const [inView, setInView] = useState(false);

	useEffect(() => {
		const el = sectionRef.current;
		if (!el) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) setInView(true);
			},
			{ threshold: 0.1 },
		);

		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	const regulations = [
		{
			title: "Doba hotelowa",
			content:
				"Pokoje wynajmowane są na doby. Doba hotelowa rozpoczyna się o godzinie 16:00, a kończy się o godzinie 10:00 ostatniego dnia pobytu.",
		},
		{
			title: "Płatności",
			content:
				"Należność za pobyt pobierana jest w dniu przyjazdu zgodnie z ustalonym przez Państwa terminem rezerwacji apartamentu. W przypadku wcześniejszego wyjazdu, niż w rezerwowanym przez Państwa terminie, należność za całość pobytu nie ulega zmianie.",
		},
		{
			title: "Meldunek",
			content:
				"Klienci zobowiązani są dokonać meldunku niezwłocznie po przyjeździe. W celu potwierdzenia tożsamości Klient ma obowiązek okazać się dokumentem z fotografią (Ust. z 10.04.1974 o ewidencji ludności i dowodach osobistych Dz.U. z 2001 nr 87 poz.960).",
		},
		{
			title: "Cisza nocna",
			content: "Cisza nocna obowiązuje od godziny 22:00 do godziny 7:00.",
		},
		{
			title: "Przekazywanie pokoju",
			content:
				"Klient nie może przekazać pokoju innym osobom, nawet jeśli nie upłynął okres, za który uiścił należną za pobyt opłatę.",
		},
		{
			title: "Osoby odwiedzające",
			content:
				"Osoby odwiedzające proszone są o opuszczenie obiektu do godziny 22:00.",
		},
		{
			title: "Naruszenie regulaminu",
			content:
				"Obsługa może odmówić dalszego świadczenia usług osobom naruszającym porządek i zasady regulaminu w trakcie przebywania na terenie obiektu, a także może żądać natychmiastowego opuszczenia obiektu bez zwrotu opłaty uiszczonej za pobyt.",
		},
		{
			title: "Anulowanie rezerwacji",
			content:
				"W przypadku niezrealizowanego pobytu zadatek przepada w całości na rzecz Baltic Pearl. Jeżeli Klient powiadomi obsługę na min. 14 dni przed planowanym przyjazdem o konieczności zmiany terminu, zaliczka zostanie przesunięta do wykorzystania do końca roku kalendarzowego. Nowy termin zostanie ustalony z pracownikiem Baltic Pearl w miarę możliwości rezerwacyjnych.",
		},
		{
			title: "Zmiana pokoju",
			content:
				"Baltic Pearl zastrzega sobie prawo do zmiany rezerwowanego pokoju na inny w razie takiej konieczności.",
		},
		{
			title: "Odpowiedzialność za mienie",
			content:
				"Właściciel obiektu nie ponosi odpowiedzialności z tytułu utraty lub uszkodzenia kosztowności, pieniędzy, papierów wartościowych, przedmiotów mających wartość naukową lub artystyczną. a także za utratę lub uszkodzenie samochodu lub innego pojazdu należącego do Klienta.",
		},
		{
			title: "Odpowiedzialność materialna",
			content:
				"Klient ponosi odpowiedzialność materialną za wszelkiego rodzaju uszkodzenia lub zniszczenia przedmiotów wyposażenia i urządzeń technicznych powstałe z jego winy.",
		},
		{
			title: "Bezpieczeństwo przeciwpożarowe",
			content:
				"Ze względu na bezpieczeństwo przeciwpożarowe zabronione jest używanie w pokojach grzałek i innych podobnych urządzeń nie stanowiących wyposażenia pokoju.",
		},
		{
			title: "Przedmioty pozostawione",
			content:
				"Przedmioty osobistego użytku pozostawione przez wyjeżdżającego gościa w pokoju będą odesłane na wskazany adres na koszt Klienta. W przypadku nie otrzymania takiej dyspozycji, rzeczy przechowywane będą przez okres 1 miesiąca, a następnie niszczone.",
		},
		{
			title: "Ochrona danych osobowych",
			content:
				"Osobom postronnym nie udzielamy żadnych informacji o danych osobowych naszych Klientów.",
		},
		{
			title: "Parkowanie",
			content:
				"Parkowanie pojazdów dozwolone jest wyłącznie w miejscu wyznaczonym do tego celu.",
		},
		{
			title: "Zakaz palenia",
			content:
				"Ze względu na komfort i bezpieczeństwo naszych Klientów oraz przepisy prawne, obowiązuje CAŁKOWITY ZAKAZ PALENIA wewnątrz apartamentów.",
		},
		{
			title: "Gospodarze pokoju",
			content:
				"W momencie otrzymania klucza do pokoju stają się Państwo jego gospodarzami.",
		},
		{
			title: "Zakończenie pobytu",
			content:
				"Po upływie terminu pobytu Klient jest zobowiązany pozostawić otrzymane klucze obsłudze. Pracownik Baltic Pearl ma prawo sprawdzić stan pokoju przy Kliencie i obciążyć go karą pieniężną za ewentualne zniszczenia w pokoju.",
		},
		{
			title: "Zgubione klucze",
			content:
				"Każde zgubienie kluczy pokojowych powinno być niezwłocznie zgłoszone obsłudze. Opłata za zgubione klucze wynosi 100 pln brutto.",
		},
		{
			title: "Cennik",
			content:
				"Cennik jest integralną częścią regulaminu, a rezerwacja oznacza zgodę na warunki regulaminu.",
		},
		{
			title: "Uwagi",
			content:
				"Wszelkiego rodzaju uwagi lub niedopatrzenia prosimy zgłaszać Obsłudze Baltic Pearl.",
		},
	];

	return (
		<section
			ref={sectionRef}
			id='regulamin'
			className='scroll-mt-18 border-t border-neutral-100 bg-white py-20 md:py-28'
		>
			<div className='mx-auto max-w-4xl px-4 sm:px-6 lg:px-8'>
				<div
					className={`text-center ${transitionBase} ${
						inView ? inViewStyles : outViewStyles
					}`}
					style={{ transitionDelay: "0ms" }}
				>
					<p className='text-sm font-semibold uppercase tracking-[0.22em] text-sky-600'>
						Regulamin
					</p>
					<h1 className='mt-2 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl'>
						Regulamin Baltic Pearl
					</h1>
					<p className='mt-4 text-sm text-neutral-600 md:text-[15px]'>
						Prosimy o zapoznanie się z zasadami obowiązującymi w Baltic Pearl.
					</p>
				</div>

				<div
					className={`mt-12 space-y-6 ${transitionBase} ${
						inView ? inViewStyles : outViewStyles
					}`}
					style={{ transitionDelay: "100ms" }}
				>
					{regulations.map((regulation, index) => (
						<div
							key={index}
							className='rounded-2xl border border-neutral-200/80 bg-neutral-50/50 p-6 shadow-sm transition-shadow hover:shadow-md'
						>
							<h2 className='text-lg font-semibold text-neutral-900'>
								{regulation.title}
							</h2>
							<p className='mt-2 text-sm leading-relaxed text-neutral-700 md:text-[15px]'>
								{regulation.content}
							</p>
						</div>
					))}
				</div>

				<div
					className={`mt-12 text-center ${transitionBase} ${
						inView ? inViewStyles : outViewStyles
					}`}
					style={{ transitionDelay: "200ms" }}
				>
					<p className='text-sm font-medium text-neutral-700'>
						Zarząd Baltic Pearl
					</p>
				</div>
			</div>
		</section>
	);
}
