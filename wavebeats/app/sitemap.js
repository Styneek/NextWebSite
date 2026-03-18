export default function sitemap() {
  const baseUrl = "https://wavebeats.pl";
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
    },
  ];
}

