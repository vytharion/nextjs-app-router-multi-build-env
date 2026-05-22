import { notFound } from "next/navigation";
import { currentSite } from "@/sites";

export default function AboutPage() {
  const site = currentSite();
  if (!site.enabledPages.includes("about")) notFound();

  return (
    <main>
      <h1>About {site.title}</h1>
      <p>{site.tagline}</p>
      <p>
        This page is generated only for sites that enable "about" in their
        registry config. Sites that don't enable it get a 404.
      </p>
    </main>
  );
}
