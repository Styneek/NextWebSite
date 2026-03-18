"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "balticpearl_cookie_consent_v1";
const LCP_DELAY_MS = 4000;

type ConsentValue = "accepted" | "rejected" | "custom";

export function CookieBanner() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		if (typeof window === "undefined") return;
		try {
			const stored = window.localStorage.getItem(STORAGE_KEY);
			if (!stored) {
				const t = setTimeout(() => setVisible(true), LCP_DELAY_MS);
				return () => clearTimeout(t);
			}
		} catch {
			const t = setTimeout(() => setVisible(true), LCP_DELAY_MS);
			return () => clearTimeout(t);
		}
	}, []);

	const saveConsent = (value: ConsentValue) => {
		try {
			window.localStorage.setItem(
				STORAGE_KEY,
				JSON.stringify({
					value,
					updatedAt: new Date().toISOString(),
				}),
			);
		} catch {
			// ignore
		}
		setVisible(false);
	};

	if (!visible) return null;

	return (
		<div className='pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4 py-6'>
			<div className='pointer-events-auto w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8'>
				<div className='flex items-start gap-4'>
					<div className='shrink-0 pt-1'>
						<Image
							src='/male.svg'
							alt='Baltic Pearl Apartamenty'
							width={80}
							height={80}
							className='h-12 w-auto object-contain'
						/>
					</div>
					<div className='space-y-4'>
						<div>
							<h2 className='text-lg font-semibold text-neutral-900 sm:text-xl'>
								Cenimy prywatność użytkowników
							</h2>
							<p className='mt-2 text-sm leading-relaxed text-neutral-600'>
								Używamy plików cookie, aby poprawić jakość przeglądania,
								wyświetlać treści dostosowane do indywidualnych potrzeb
								użytkowników oraz analizować ruch na stronie. Kliknięcie
								przycisku{" "}
								<span className='font-semibold'>„Akceptuj wszystko”</span>{" "}
								oznacza zgodę na wykorzystywanie przez nas plików cookie zgodnie
								z{" "}
								<Link
									href='/polityka-prywatnosci'
									className='font-medium text-sky-700 underline hover:text-sky-800'
								>
									polityką prywatności
								</Link>
								.
							</p>
						</div>

						<div className='flex flex-wrap gap-3 pt-1'>
							<button
								type='button'
								onClick={() => saveConsent("custom")}
								className='inline-flex items-center justify-center rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-800 hover:border-sky-500 hover:text-sky-700'
							>
								Dostosuj
							</button>
							<button
								type='button'
								onClick={() => saveConsent("rejected")}
								className='inline-flex items-center justify-center rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-800 hover:border-neutral-400'
							>
								Odrzuć
							</button>
							<button
								type='button'
								onClick={() => saveConsent("accepted")}
								className='inline-flex items-center justify-center rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sky-800'
							>
								Akceptuj wszystko
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
