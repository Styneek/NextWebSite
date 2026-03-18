"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const transitionBase = "transition-all duration-700 ease-out";
const inViewStyles = "translate-y-0 opacity-100";
const outViewStyles = "translate-y-8 opacity-0";

export function ContactSection() {
	const sectionRef = useRef<HTMLElement>(null);
	const [inView, setInView] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(
		null,
	);
	const [formData, setFormData] = useState({
		arrivalDate: "",
		departureDate: "",
		name: "",
		phone: "",
		email: "",
		message: "",
		consent: false,
	});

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

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!formData.consent) {
			setSubmitStatus("error");
			return;
		}

		setIsSubmitting(true);
		setSubmitStatus(null);

		try {
			const response = await fetch("/api/send-email", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					...formData,
					formType: "contact",
				}),
			});

			const data = await response.json();

			if (!response.ok) {
				throw new Error(data.error || "Błąd podczas wysyłania");
			}

			setSubmitStatus("success");
			setFormData({
				arrivalDate: "",
				departureDate: "",
				name: "",
				phone: "",
				email: "",
				message: "",
				consent: false,
			});

			setTimeout(() => setSubmitStatus(null), 5000);
		} catch (error) {
			console.error("Form submission error:", error);
			setSubmitStatus("error");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section
			ref={sectionRef}
			id='kontakt'
			className='scroll-mt-18 border-t border-neutral-100 bg-white py-20 md:py-28'
		>
			<div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
				<div
					className={`text-center ${transitionBase} ${
						inView ? inViewStyles : outViewStyles
					}`}
					style={{ transitionDelay: "0ms" }}
				>
					<p className='text-sm font-semibold uppercase tracking-[0.22em] text-sky-600'>
						Kontakt
					</p>
					<h2 className='mt-2 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl'>
						Skontaktuj się z nami
					</h2>
					<p className='mt-3 text-sm text-neutral-500 md:text-[15px]'>
						Masz pytania? Chcesz sprawdzić dostępność? Napisz lub zadzwoń.
					</p>
				</div>

				<div className='mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16'>
					<div
						className={`space-y-8 ${transitionBase} ${
							inView ? inViewStyles : outViewStyles
						}`}
						style={{ transitionDelay: "100ms" }}
					>
						<div>
							<h3 className='text-lg font-semibold text-neutral-900'>
								Apartamenty "Baltic Pearl"
							</h3>
							<div className='mt-3 space-y-1 text-sm text-neutral-600'>
								<p>ul. W. Szymborskiej 18</p>
								<p>76-270 Ustka</p>
							</div>
						</div>

						<div>
							<h3 className='text-lg font-semibold text-neutral-900'>
								Telefon
							</h3>
							<p className='mt-2 text-sm text-neutral-600'>
								<a
									href='tel:+48660616957'
									className='transition-colors hover:text-sky-600'
								>
									+48 660 616 957
								</a>
							</p>
						</div>

						<div>
							<h3 className='text-lg font-semibold text-neutral-900'>Email</h3>
							<p className='mt-2 text-sm text-neutral-600'>
								<a
									href='mailto:biuro@apartamentybalticpearl.pl'
									className='transition-colors hover:text-sky-600'
								>
									biuro@apartamentybalticpearl.pl
								</a>
							</p>
						</div>

						<div className='rounded-2xl border border-neutral-200/80 bg-neutral-50/50 p-6'>
							<h3 className='text-lg font-semibold text-neutral-900'>
								Dane do przelewu
							</h3>
							<div className='mt-4 space-y-3 text-sm text-neutral-600'>
								<div>
									<p className='font-medium text-neutral-900'>Odbiorca:</p>
									<p>Baltic Pearl</p>
								</div>
								<div>
									<p className='font-medium text-neutral-900'>BNP Paribas:</p>
									<p className='font-mono'>53 1600 1462 1021 6372 0000 0007</p>
								</div>
								<div>
									<p className='font-medium text-neutral-900'>Bank Pekao:</p>
									<p className='font-mono'>05 1240 3770 1111 0011 2633 5700</p>
								</div>
							</div>
						</div>
					</div>

					<div
						className={`${transitionBase} ${
							inView ? inViewStyles : outViewStyles
						}`}
						style={{ transitionDelay: "200ms" }}
					>
						<div className='rounded-3xl border border-neutral-200/80 bg-neutral-50/50 p-6 shadow-sm md:p-8'>
							<h3 className='text-lg font-semibold text-neutral-900'>
								Sprawdź dostępność
							</h3>
							<p className='mt-2 text-sm text-neutral-600'>
								Wypełnij formularz, a skontaktujemy się z Tobą w sprawie
								rezerwacji.
							</p>

							<form
								onSubmit={handleSubmit}
								className='mt-6 space-y-4'
							>
								<div className='grid gap-4 sm:grid-cols-2'>
									<div>
										<label
											htmlFor='arrivalDate'
											className='block text-xs font-medium text-neutral-700'
										>
											Data przyjazdu
										</label>
										<input
											type='date'
											id='arrivalDate'
											required
											value={formData.arrivalDate}
											onChange={(e) =>
												setFormData({
													...formData,
													arrivalDate: e.target.value,
												})
											}
											className='mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-900 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20'
										/>
									</div>

									<div>
										<label
											htmlFor='departureDate'
											className='block text-xs font-medium text-neutral-700'
										>
											Data wyjazdu
										</label>
										<input
											type='date'
											id='departureDate'
											required
											value={formData.departureDate}
											onChange={(e) =>
												setFormData({
													...formData,
													departureDate: e.target.value,
												})
											}
											className='mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-900 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20'
										/>
									</div>
								</div>

								<div>
									<label
										htmlFor='name'
										className='block text-xs font-medium text-neutral-700'
									>
										Imię i nazwisko
									</label>
									<input
										type='text'
										id='name'
										required
										value={formData.name}
										onChange={(e) =>
											setFormData({ ...formData, name: e.target.value })
										}
										className='mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-900 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20'
									/>
								</div>

								<div className='grid gap-4 sm:grid-cols-2'>
									<div>
										<label
											htmlFor='phone'
											className='block text-xs font-medium text-neutral-700'
										>
											Telefon
										</label>
										<input
											type='tel'
											id='phone'
											required
											value={formData.phone}
											onChange={(e) =>
												setFormData({ ...formData, phone: e.target.value })
											}
											placeholder='+48 123 456 789'
											className='mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-900 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20'
										/>
									</div>

									<div>
										<label
											htmlFor='email'
											className='block text-xs font-medium text-neutral-700'
										>
											Email
										</label>
										<input
											type='email'
											id='email'
											required
											value={formData.email}
											onChange={(e) =>
												setFormData({ ...formData, email: e.target.value })
											}
											placeholder='twoj@email.pl'
											className='mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-900 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20'
										/>
									</div>
								</div>

								<div>
									<label
										htmlFor='message'
										className='block text-xs font-medium text-neutral-700'
									>
										Dodatkowe informacje (opcjonalnie)
									</label>
									<textarea
										id='message'
										rows={4}
										value={formData.message}
										onChange={(e) =>
											setFormData({ ...formData, message: e.target.value })
										}
										placeholder='Masz dodatkowe pytania lub uwagi?'
										className='mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-900 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 resize-none'
									/>
								</div>
								<div className='flex items-start gap-3 pt-1'>
									<input
										id='contact-consent'
										type='checkbox'
										required
										checked={formData.consent}
										onChange={(e) =>
											setFormData({ ...formData, consent: e.target.checked })
										}
										className='mt-1 h-4 w-4 rounded border-neutral-300 text-sky-600 focus:ring-sky-500'
									/>
									<label
										htmlFor='contact-consent'
										className='text-xs text-neutral-600 sm:text-sm'
									>
										Wyrażam zgodę na przetwarzanie moich danych osobowych w celu
										prawidłowej obsługi zapytania i realizacji usług.
										Przeczytałem{" "}
										<Link
											href='/polityka-prywatnosci'
											className='font-medium text-sky-600 underline hover:text-sky-700'
										>
											politykę prywatności
										</Link>
										.
									</label>
								</div>

								{submitStatus === "success" && (
									<div className='rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800'>
										✓ Formularz został wysłany! Skontaktujemy się z Tobą
										wkrótce.
									</div>
								)}
								{submitStatus === "error" && (
									<div className='rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800'>
										✗ Wystąpił błąd podczas wysyłania. Spróbuj ponownie lub
										skontaktuj się bezpośrednio.
									</div>
								)}
								<button
									type='submit'
									disabled={isSubmitting}
									className='w-full rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-sky-600/40 transition hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed'
								>
									{isSubmitting ? "Wysyłanie..." : "Wyślij zapytanie"}
								</button>
							</form>
						</div>
					</div>
				</div>

				<div
					className={`mt-12 ${transitionBase} ${
						inView ? inViewStyles : outViewStyles
					}`}
					style={{ transitionDelay: "300ms" }}
				>
					<div className='overflow-hidden rounded-3xl border border-neutral-200/80 shadow-sm'>
						<iframe
							src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2348.1234567890123!2d16.8922699!3d54.5827972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46fe3f3e056f6139%3A0x7905224bb5721d85!2sBaltic%20Pearl%20Ustka!5e0!3m2!1spl!2spl!4v1707654321000!5m2!1spl!2spl'
							width='100%'
							height='450'
							style={{ border: 0 }}
							allowFullScreen
							loading='lazy'
							referrerPolicy='no-referrer-when-downgrade'
							className='w-full'
							title='Lokalizacja Apartamenty Baltic Pearl'
						/>
					</div>
					<p className='mt-3 text-center text-xs text-neutral-500'>
						ul. W. Szymborskiej 18, 76-270 Ustka
					</p>
				</div>
			</div>
		</section>
	);
}
