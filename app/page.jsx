"use client";

import { useState, useEffect } from "react";

function HomePage() {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phone: "",
		message: "",
	});

	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	const galleryImages = [
		"/img/galeria/DSC07325.jpg",
		"/img/galeria/DSC07368.jpg",
		"/img/galeria/DSC07279.jpg",
		"/img/galeria/_DSC5899.JPG",
		"/img/galeria/0676.jpg",
		"/img/galeria/1216.jpg",
		"/img/galeria/20241027_194112.jpg",
		"/img/galeria/468457318_122126256452475174_6491661638911713934_n.jpg",
		"/img/galeria/468509611_122126256428475174_3916571023407978144_n.jpg",
		"/img/galeria/595875561_1283902173754262_4057468383962312276_n.jpg",
		"/img/galeria/foto-261.jpg",
		"/img/galeria/IL6A4110.jpg",
		"/img/galeria/IL6A7108.jpg",
		"/img/galeria/IL6A7151.jpg",
		"/img/galeria/ZUPELNIEIINNAOPOWIESCMIELNO240120252048-1064.JPG",
		"/img/galeria/ZUPELNIEINNAOPOWIESCSTEZYCA100120252048-1074.JPG",
	];

	const [currentSlide, setCurrentSlide] = useState(0);

	useEffect(() => {
		if (
			typeof window !== "undefined" &&
			"scrollRestoration" in window.history
		) {
			window.history.scrollRestoration = "manual";
		}
		if (typeof window !== "undefined" && !window.location.hash) {
			window.scrollTo({ top: 0, left: 0, behavior: "auto" });
		}
		return () => {
			if (
				typeof window !== "undefined" &&
				"scrollRestoration" in window.history
			) {
				window.history.scrollRestoration = "auto";
			}
		};
	}, []);

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Formularz wysłany:", formData);
		alert("Dziękujemy za wiadomość! Skontaktujemy się z Tobą wkrótce.");
		setFormData({
			name: "",
			email: "",
			phone: "",
			message: "",
		});
	};

	const scrollToTop = () => {
		if (typeof window !== "undefined") {
			window.scrollTo({
				top: 0,
				behavior: "smooth",
			});
		}
		setIsMobileMenuOpen(false);
	};

	const toggleMobileMenu = () => {
		setIsMobileMenuOpen(!isMobileMenuOpen);
	};

	const closeMobileMenu = () => {
		setIsMobileMenuOpen(false);
	};

	return (
		<div className='app'>
			<div className='hero-background'>
				<div className='hero-overlay'></div>
			</div>
			<nav className='navbar'>
				<div className='nav-container'>
					<div
						className='nav-logo'
						onClick={scrollToTop}
					>
						<img
							src='/img/Artboard1_3.png'
							alt='WaveBeats Logo'
							className='logo-image'
						/>
					</div>

					<div className='nav-links desktop-menu'>
						<a href='#o-nas'>O nas</a>
						<a href='#uslugi'>Usługi</a>
						<a href='#galeria'>Galeria</a>
						<a href='#kontakt'>Kontakt</a>
					</div>

					<div
						className='mobile-menu-toggle'
						onClick={toggleMobileMenu}
					>
						<div className={`hamburger ${isMobileMenuOpen ? "open" : ""}`}>
							<span></span>
							<span></span>
							<span></span>
						</div>
					</div>
				</div>

				<div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
					<div className='mobile-menu-links'>
						<a
							href='#o-nas'
							onClick={closeMobileMenu}
						>
							O nas
						</a>
						<a
							href='#uslugi'
							onClick={closeMobileMenu}
						>
							Usługi
						</a>
						<a
							href='#galeria'
							onClick={closeMobileMenu}
						>
							Galeria
						</a>
						<a
							href='#kontakt'
							onClick={closeMobileMenu}
						>
							Kontakt
						</a>
					</div>
				</div>
			</nav>

			<section className='hero'>
				<div className='hero-content'>
					<div className='hero-logo'>
						<img
							src='/img/Artboard1_3.png'
							alt='WaveBeats Logo'
							className='hero-logo-image'
						/>
					</div>
					<div className='hero-text'>
						<h1>WaveBeats – nagłośnienie, oświetlenie i scena</h1>
						<a
							href='#kontakt'
							className='cta-button'
						>
							Skontaktuj się z nami
						</a>
					</div>
				</div>
				<a
					href='#o-nas'
					className='scroll-down'
					aria-label='Przejdź do sekcji O nas'
				>
					<svg
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='2'
						strokeLinecap='round'
						strokeLinejoin='round'
					>
						<path d='M6 9l6 6 6-6' />
					</svg>
				</a>
			</section>

			<section
				id='o-nas'
				className='about'
			>
				<div className='container'>
					<div className='section-header'>
						<h2>O nas</h2>
					</div>

					<div className='about-content'>
						<div className='about-text'>
							<div className='about-paragraph'>
								<p>
									Wave Beats - jesteśmy firmą zajmującą się techniką sceniczną
									oraz eventową. Zapewniamy kompleksowe nagłośnienie i
									oświetlenie koncertów, przedstawień, konferencji oraz innych
									wydarzeń kulturalnych.
								</p>
							</div>

							<div className='about-paragraph'>
								<p>
									Specjalizujemy się w realizacji małych i średnich wielkości
									eventów. Przez lata zgromadziliśmy zaplecze sprzętowe, które
									pozwala sprostać wymaganiom stawianym przez artystów. W ekipie
									technicznej posiadamy doświadczonych realizatorów, którzy
									pracują w branży od wielu lat i współpracują z największymi
									gwiazdami polskiej sceny muzycznej.
								</p>
							</div>

							<div className='about-paragraph'>
								<p>
									Dzięki doświadczeniu naszej firmy i starannemu podejściu do
									każdego zlecenia jesteśmy w stanie zapewnić realizację
									wydarzenia na najwyższym poziomie. Priorytetem dla nas jest
									zadowolenie zarówno organizatorów jak i publiczności. Z chęcią
									zrealizujemy Państwa wydarzenie. Zapraszamy do współpracy.
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section
				id='uslugi'
				className='services'
			>
				<div className='container'>
					<div className='section-header'>
						<h2>Nasze usługi</h2>
						<p>Kompleksowe rozwiązania dla Twojego eventu</p>
					</div>

					<div className='services-layout'>
						<div className='service-row'>
							<div className='service-row__image'>
								<img
									src='/img/galeria/DSC07178.jpg'
									alt='Nagłośnienie koncertów i wydarzeń'
								/>
							</div>
							<div className='service-row__content'>
								<h3>Nagłośnienie</h3>
								<p>
									Projektujemy i realizujemy systemy nagłośnienia dopasowane do
									miejsca oraz charakteru wydarzenia – od kameralnych eventów po
									plenerowe koncerty.
								</p>
							</div>
						</div>

						<div className='service-row service-row--reverse'>
							<div className='service-row__image'>
								<img
									src='/img/galeria/Unknown-6.jpg'
									alt='Oświetlenie sceniczne i efektowe'
								/>
							</div>
							<div className='service-row__content'>
								<h3>Oświetlenie</h3>
								<p>
									Budujemy scenografię świetlną, która podkreśla klimat
									wydarzenia – od eleganckich gal po dynamiczne koncerty i
									festiwale.
								</p>
							</div>
						</div>

						<div className='service-row'>
							<div className='service-row__image'>
								<img
									src='/img/herok.jpg'
									alt='Scena i konstrukcje eventowe'
								/>
							</div>
							<div className='service-row__content'>
								<h3>Scena</h3>
								<p>
									Dostarczamy kompletne rozwiązania sceniczne – stabilne
									konstrukcje, zadaszenia oraz infrastrukturę niezbędną do
									bezpiecznej realizacji wydarzeń.
								</p>
							</div>
						</div>

						<div className='service-row service-row--reverse'>
							<div className='service-row__image'>
								<img
									src='/img/galeria/Unknown-4.jpg'
									alt='Streaming live wydarzeń'
								/>
							</div>
							<div className='service-row__content'>
								<h3>Streaming live</h3>
								<p>
									Realizujemy wielokamerowe transmisje na żywo do Internetu – od
									koncertów i konferencji po wydarzenia hybrydowe i webinary.
								</p>
								<ul>
									<li>
										Planowanie koncepcji transmisji i przebiegu wydarzenia
									</li>
									<li>Obsługa wielu kamer i realizacja wizji na żywo</li>
									<li>Streaming na Facebook, YouTube i inne platformy</li>
									<li>Zapisy wideo do późniejszej publikacji lub montażu</li>
								</ul>
							</div>
						</div>

						<div className='service-row'>
							<div className='service-row__image'>
								<img
									src='/img/galeria/Unknown-5.jpg'
									alt='Instalacje stałe nagłośnienia i oświetlenia'
								/>
							</div>
							<div className='service-row__content'>
								<h3>Instalacje</h3>
								<p>
									Projektujemy i montujemy stałe systemy nagłośnienia,
									oświetlenia w obiektach kulturalnych, sportowych i
									komercyjnych.
								</p>
								<ul>
									<li>Audyt akustyczny i dobór odpowiednich rozwiązań</li>
									<li>Projekt techniczny systemu audio, światła i wideo</li>
									<li>Profesjonalny montaż i konfiguracja urządzeń</li>
									<li>Szkolenie obsługi i serwis powdrożeniowy</li>
								</ul>
							</div>
						</div>

						<div className='service-row service-row--reverse'>
							<div className='service-row__image'>
								<img
									src='/img/Unknown-9.jpg'
									alt='Wynajem sprzętu eventowego'
								/>
							</div>
							<div className='service-row__content'>
								<h3>Wynajem sprzętu</h3>
								<p>
									Oferujemy wynajem profesjonalnego sprzętu nagłośnieniowego,
									oświetleniowego i scenicznego na eventy, koncerty oraz
									imprezy. Sprzęt transportowany w solidnych road case’ach,
									gotowy do realizacji Twojego wydarzenia.
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section
				id='galeria'
				className='gallery'
			>
				<div className='container'>
					<div className='section-header'>
						<h2>Galeria</h2>
						<p>Zobacz, jak wyglądają realizowane przez nas wydarzenia</p>
					</div>

					<div className='gallery-slider'>
						<div className='gallery-slide-wrapper'>
							{galleryImages.map((src, index) => (
								<div
									key={src}
									className={`gallery-slide ${index === currentSlide ? "active" : ""}`}
								>
									<img
										src={src}
										alt={`Galeria ${index + 1}`}
									/>
								</div>
							))}
						</div>

						<button
							type='button'
							className='gallery-arrow gallery-arrow--prev'
							onClick={() =>
								setCurrentSlide(
									(prev) =>
										(prev - 1 + galleryImages.length) % galleryImages.length,
								)
							}
							aria-label='Poprzednie zdjęcie'
						>
							‹
						</button>
						<button
							type='button'
							className='gallery-arrow gallery-arrow--next'
							onClick={() =>
								setCurrentSlide((prev) => (prev + 1) % galleryImages.length)
							}
							aria-label='Następne zdjęcie'
						>
							›
						</button>

						<div className='gallery-dots'>
							{galleryImages.map((_, index) => (
								<button
									key={index}
									type='button'
									className={`gallery-dot ${index === currentSlide ? "active" : ""}`}
									onClick={() => setCurrentSlide(index)}
									aria-label={`Pokaż zdjęcie ${index + 1}`}
								/>
							))}
						</div>
					</div>
				</div>
			</section>

			<section
				id='kontakt'
				className='contact'
			>
				<div className='container'>
					<div className='contact-content'>
						<div className='contact-info'>
							<h2 className='header-contact'>Skontaktuj się z nami</h2>
							<p>
								Jesteśmy gotowi pomóc w realizacji Twojego projektu. Skontaktuj
								się z nami, aby omówić szczegóły i otrzymać indywidualną ofertę.
							</p>
							<div className='contact-details'>
								<div className='contact-item'>
									<svg
										viewBox='0 0 24 24'
										fill='currentColor'
									>
										<path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' />
									</svg>
									<div>
										<h4>Karol Nadolski</h4>
										<p>Właściciel / Biuro</p>
										<p>
											<a href='tel:+48516270355'>+48 516 270 355</a>
										</p>
										<p>
											<a href='mailto:wavebeatsoffice@gmail.com'>
												wavebeatsoffice@gmail.com
											</a>
										</p>
										<p>
											<a href='mailto:biuro@wavebeats.pl'>biuro@wavebeats.pl</a>
										</p>
									</div>
								</div>
								<div className='contact-item'>
									<svg
										viewBox='0 0 24 24'
										fill='currentColor'
									>
										<path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' />
									</svg>
									<div>
										<h4>Adam Wysocki</h4>
										<p>Specjalista ds. technicznych</p>
										<p>
											<a href='tel:+48511829629'>+48 511 829 629</a>
										</p>
										<p>
											<a href='mailto:adam@wavebeats.pl'>adam@wavebeats.pl</a>
										</p>
									</div>
								</div>
								<div className='contact-item'>
									<svg
										viewBox='0 0 24 24'
										fill='currentColor'
									>
										<path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' />
									</svg>
									<div>
										<h4>Paweł Doering</h4>
										<p>Magazyn</p>
										<p>
											<a href='tel:+48661289487'>+48 661 289 487</a>
										</p>
										<p>
											<a href='mailto:pawel@wavebeats.pl'>pawel@wavebeats.pl</a>
										</p>
									</div>
								</div>
								<div className='contact-item'>
									<svg
										viewBox='0 0 24 24'
										fill='currentColor'
									>
										<path d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z' />
									</svg>
									<div>
										<h4>Adres</h4>
										<p>
											Gniewino ul. Sportowa 6
											<br />
											84-250 Gniewino
										</p>
									</div>
								</div>
								<div className='contact-item'>
									<svg
										viewBox='0 0 24 24'
										fill='currentColor'
									>
										<path d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' />
									</svg>
									<div>
										<h4>Facebook</h4>
										<a
											href='https://www.facebook.com/profile.php?id=61564255244791'
											target='_blank'
											rel='noopener noreferrer'
											className='facebook-link'
										>
											WaveBeats na Facebooku
										</a>
									</div>
								</div>
							</div>
						</div>

						<div className='contact-form-container'>
							<form
								onSubmit={handleSubmit}
								className='contact-form'
							>
								<div className='form-group'>
									<label htmlFor='name'>Imię i nazwisko *</label>
									<input
										type='text'
										id='name'
										name='name'
										value={formData.name}
										onChange={handleInputChange}
										required
									/>
								</div>

								<div className='form-row'>
									<div className='form-group'>
										<label htmlFor='email'>Email *</label>
										<input
											type='email'
											id='email'
											name='email'
											value={formData.email}
											onChange={handleInputChange}
											required
										/>
									</div>

									<div className='form-group'>
										<label htmlFor='phone'>Telefon</label>
										<input
											type='tel'
											id='phone'
											name='phone'
											value={formData.phone}
											onChange={handleInputChange}
										/>
									</div>
								</div>

								<div className='form-group message-group'>
									<label htmlFor='message'>Wiadomość *</label>
									<textarea
										id='message'
										name='message'
										value={formData.message}
										onChange={handleInputChange}
										rows='5'
										className='message-textarea'
										required
										placeholder='Opisz swój projekt lub zapytanie...'
									></textarea>
								</div>

								<button
									type='submit'
									className='submit-btn'
								>
									Wyślij wiadomość
								</button>
							</form>
						</div>
					</div>
				</div>
			</section>

			<footer className='footer'>
				<div className='container'>
					<div className='footer-content'>
						<div className='footer-section'>
							<div className='footer-logo'>
								<img
									src='/img/Artboard1_3.png'
									alt='WaveBeats Logo'
									className='footer-logo-image'
								/>
							</div>

							<p>NAGŁOŚNIENIE | OŚWIETLENIE | SCENA</p>
						</div>

						<div className='footer-section'>
							<h4>Usługi</h4>
							<ul>
								<li>Scena</li>
								<li>Nagłośnienie</li>
								<li>Oświetlenie</li>
								<li>Streaming live</li>
								<li>Instalacje</li>
								<li>Wynajem sprzętu</li>
							</ul>
						</div>

						<div className='footer-section'>
							<h4>Dane firmy</h4>
							<ul>
								<li>Wave Beats Karol Nadolski</li>
								<li>Gniewino ul. Sportowa 6</li>
								<li>84-250 Gniewino</li>
								<li>NIP: 588 243 50 32</li>
								<li>REGON: 369306760</li>
							</ul>
						</div>
					</div>

					<div className='footer-bottom'>
						<p>&copy; 2025 WaveBeats</p>
					</div>
				</div>
			</footer>
		</div>
	);
}

export default HomePage;
