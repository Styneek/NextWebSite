const LCP_IMAGE = { src: "/IMG_8733.jpg", alt: "Plaża w Ustce" } as const;

export function HeroLCP() {
  return (
    <div
      id="hero-lcp-server"
      className="pointer-events-none absolute left-0 right-0 top-0 z-0 h-screen w-full overflow-hidden bg-neutral-900"
      aria-hidden
    >
      <img
        src={LCP_IMAGE.src}
        alt={LCP_IMAGE.alt}
        fetchPriority="high"
        decoding="async"
        className="h-full w-full object-cover"
        sizes="100vw"
      />
    </div>
  );
}
