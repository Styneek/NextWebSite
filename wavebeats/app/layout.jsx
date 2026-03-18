import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://wavebeats.pl"),
  title: "WaveBeats – technika sceniczna, nagłośnienie i oświetlenie",
  description:
    "WaveBeats – profesjonalna technika sceniczna. Nagłośnienie, oświetlenie i scena dla koncertów, konferencji i wydarzeń kulturalnych na Pomorzu.",
  keywords: [
    "WaveBeats",
    "technika sceniczna",
    "nagłośnienie",
    "oświetlenie",
    "scena",
    "eventy",
    "koncerty",
    "konferencje",
    "Pomorze",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "WaveBeats – technika sceniczna, nagłośnienie i oświetlenie",
    description:
      "Technika sceniczna WaveBeats – kompleksowe nagłośnienie, oświetlenie i scena dla wydarzeń kulturalnych, koncertów i konferencji.",
    url: "https://wavebeats.pl",
    siteName: "WaveBeats",
    locale: "pl_PL",
    type: "website",
  },
  icons: {
    icon: "/fav3.png",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "WaveBeats",
  url: "https://wavebeats.pl",
  logo: "https://wavebeats.pl/fav3.png",
  description:
    "WaveBeats – technika sceniczna: nagłośnienie, oświetlenie i scena dla eventów, koncertów i konferencji.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ul. Sportowa 6",
    addressLocality: "Gniewino",
    postalCode: "84-250",
    addressCountry: "PL",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+48 516 270 355",
      contactType: "customer service",
      email: "biuro@wavebeats.pl",
      areaServed: "PL",
      availableLanguage: ["pl"],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

