"use client";

import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const CookieBanner = dynamic(
	() => import("./CookieBanner").then((mod) => ({ default: mod.CookieBanner })),
	{
		ssr: false,
	},
);

type MainLayoutProps = {
	children: ReactNode;
};

const NAV_LINKS = [
	{ href: "/#o-nas", label: "O nas" },
	{ href: "/#oferta", label: "Oferta" },
	{ href: "/#cennik", label: "Cennik" },
	{ href: "/#galeria", label: "Galeria" },
	{ href: "/#kontakt", label: "Kontakt" },
	{ href: "/regulamin", label: "Regulamin" },
];

const HEADER_OFFSET = 0;

export function MainLayout({ children }: MainLayoutProps) {
	const [menuOpen, setMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const pathname = usePathname();
	const router = useRouter();

	useEffect(() => {
		if (window.location.hash) return;
		window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
	}, [pathname]);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 20);
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const handleNavClick = (
		e: React.MouseEvent<HTMLAnchorElement>,
		href: string,
	) => {
		const hash = href.split("#")[1];
		e.preventDefault();
		setMenuOpen(false);

		if (!hash) {
			router.push(href);
			return;
		}

		if (pathname !== "/") {
			router.push(href);
			return;
		}

		const el = document.getElementById(hash);
		if (!el) return;

		const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
		window.scrollTo({ top, behavior: "smooth" });
		history.replaceState(null, "", `#${hash}`);
	};

	return (
		<div className='min-h-screen overflow-x-hidden bg-white text-neutral-900'>
			<main className='relative pb-24'>{children}</main>

			<header
				className={`fixed left-0 right-0 top-0 z-50 transition-[padding-top] duration-500 ease-out ${
					scrolled ? "pt-0" : "pt-0 md:pt-5"
				}`}
			>
				<div
					className={`flex h-14 items-center justify-between border border-white/15 shadow-xl backdrop-blur-xl md:h-16 w-[calc(100%+5rem)] -mx-10 rounded-2xl border-white/15 bg-slate-800 pl-16 pr-16 shadow-lg md:transition-all md:duration-700 md:ease-out ${
						scrolled
							? ""
							: "md:w-auto md:mx-auto md:max-w-4xl md:rounded-full md:bg-slate-800/90 md:px-6 md:pl-4 md:pr-4 lg:px-8"
					}`}
				>
					<Link
						href='/#home'
						className='flex shrink-0 items-center transition-transform duration-200 hover:scale-105 active:scale-100'
						onClick={(e) => {
							e.preventDefault();
							setMenuOpen(false);
							if (pathname !== "/") {
								router.push("/#home");
								return;
							}
							window.scrollTo({ top: 0, behavior: "smooth" });
						}}
					>
						<Image
							src='/male.svg'
							alt='Baltic Apartamenty Ustka'
							width={180}
							height={60}
							className='h-11 w-auto object-contain drop-shadow-sm md:h-12'
							priority
						/>
					</Link>

					<nav
						className='hidden items-center gap-0.5 lg:flex'
						aria-label='Główne menu'
					>
						{NAV_LINKS.map(({ href, label }) => (
							<Link
								key={href}
								href={href}
								onClick={(e) => handleNavClick(e, href)}
								className='group relative rounded-full px-4 py-2.5 text-[13px] font-medium text-slate-200 transition-colors hover:text-white'
							>
								<span className='relative z-10'>{label}</span>
								<span
									className='absolute inset-0 rounded-full bg-sky-500/0 transition-all duration-300 group-hover:bg-sky-500/25'
									aria-hidden
								/>
							</Link>
						))}
					</nav>

					<div className='flex items-center'>
						<button
							type='button'
							aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
							aria-expanded={menuOpen}
							className='flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl transition-colors hover:bg-white/10 lg:hidden'
							onClick={() => setMenuOpen((o) => !o)}
						>
							<span
								className={`block h-0.5 w-5 rounded-full bg-white transition-all duration-200 ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
							/>
							<span
								className={`block h-0.5 w-5 rounded-full bg-white transition-all duration-200 ${menuOpen ? "scale-0 opacity-0" : ""}`}
							/>
							<span
								className={`block h-0.5 w-5 rounded-full bg-white transition-all duration-200 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
							/>
						</button>
					</div>
				</div>

				<div
					className={`mt-2 overflow-hidden rounded-2xl border border-white/15 bg-slate-800/95 shadow-xl backdrop-blur-xl transition-all duration-300 lg:hidden mx-4 md:mx-6`}
					style={{
						maxHeight: menuOpen ? "80vh" : "0",
						opacity: menuOpen ? 1 : 0,
					}}
				>
					<nav
						className='flex flex-col px-4 py-4'
						aria-label='Menu mobilne'
					>
						{NAV_LINKS.map(({ href, label }) => (
							<Link
								key={href}
								href={href}
								className='rounded-xl py-3.5 pl-3 text-[15px] font-medium text-slate-200 transition-colors active:bg-white/10 active:text-white'
								onClick={(e) => handleNavClick(e, href)}
							>
								{label}
							</Link>
						))}
					</nav>
				</div>
			</header>

			<footer className='border-t border-slate-700 bg-slate-900 text-white'>
				<div className='mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8'>
					<div className='flex flex-col gap-8 md:flex-row md:items-start md:justify-between'>
						<div className='space-y-4 md:max-w-md'>
							<Link
								href='/#home'
								onClick={(e) => {
									e.preventDefault();
									setMenuOpen(false);
									if (pathname !== "/") {
										router.push("/#home");
										return;
									}
									window.scrollTo({ top: 0, behavior: "smooth" });
								}}
								className='inline-block transition-transform duration-200 hover:scale-105'
							>
								<Image
									src='/duze.svg'
									alt='Baltic Pearl Apartamenty Ustka'
									width={180}
									height={60}
									className='h-30 w-auto object-contain brightness-0 invert'
								/>
							</Link>
							<p className='text-sm text-slate-300'>
								Apartamenty nad morzem w Ustce. Komfortowe wnętrza, blisko
								plaży, wysoki standard.
							</p>
						</div>

						<div className='space-y-4 md:text-right'>
							<h3 className='text-sm font-semibold uppercase tracking-wide text-white'>
								Kontakt
							</h3>
							<div className='space-y-3 text-sm text-slate-300'>
								<div>
									<p className='font-medium text-white'>
										Apartamenty "Baltic Pearl"
									</p>
									<p>ul. W. Szymborskiej 18</p>
									<p>76-270 Ustka</p>
								</div>
								<div>
									<p>
										<a
											href='tel:+48660616957'
											className='transition-colors hover:text-sky-400'
										>
											+48 660 616 957
										</a>
									</p>
								</div>
								<div>
									<p>
										<a
											href='mailto:biuro@apartamentybalticpearl.pl'
											className='transition-colors hover:text-sky-400'
										>
											biuro@apartamentybalticpearl.pl
										</a>
									</p>
								</div>
							</div>
						</div>
					</div>

					<div className='mt-8 border-t border-slate-700 pt-8'>
						<p className='text-center text-xs text-slate-400'>
							© {new Date().getFullYear()} Baltic Pearl · Wszelkie prawa
							zastrzeżone
						</p>
					</div>
				</div>
			</footer>

			<CookieBanner />
		</div>
	);
}
