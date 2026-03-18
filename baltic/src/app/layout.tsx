import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
	display: "swap",
	preload: true,
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
	display: "swap",
	preload: false,
});

export const metadata: Metadata = {
	title: "Baltic – Apartamenty w Ustce",
	description:
		"Nowoczesne apartamenty nad morzem w Ustce. Komfortowe wnętrza, blisko plaży, parking, wysoki standard. Zarezerwuj swój pobyt w Baltic Apartamenty.",
	icons: {
		icon: "/favicon.png",
		apple: "/favicon.png",
	},
	other: {
		"format-detection": "telephone=no",
	},
	metadataBase: new URL("https://apartamentybalticpearl.pl"),
};

export const viewport = {
	width: "device-width",
	initialScale: 1,
	maximumScale: 5,
	userScalable: true,
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='pl'>
			<head>
				<link
					rel='preload'
					href='/IMG_8733.jpg'
					as='image'
					fetchPriority='high'
				/>
			</head>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<GoogleTagManager gtmId='GTM-NF8K5BT5' />
				{children}
			</body>
		</html>
	);
}
