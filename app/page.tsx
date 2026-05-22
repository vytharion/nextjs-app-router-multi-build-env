export default function HomePage() {
  const site = process.env.SEO_SITE;
  return (
    <main>
      <h1>Hello from {site}</h1>
      <p>This build was produced with SEO_SITE={site}.</p>
    </main>
  );
}
