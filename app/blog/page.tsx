import { notFound } from "next/navigation";
import { currentSite } from "@/sites";

export default function BlogIndex() {
  const site = currentSite();
  if (!site.enabledPages.includes("blog")) notFound();

  return (
    <main>
      <h1>Blog — {site.title}</h1>
      <p>Coming soon.</p>
    </main>
  );
}
