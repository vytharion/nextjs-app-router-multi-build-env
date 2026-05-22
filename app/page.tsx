import Link from "next/link";
import { currentSite } from "@/sites";

export default function HomePage() {
  const site = currentSite();
  const navTargets = site.enabledPages.filter((p) => p !== "home");

  return (
    <main>
      <h1>{site.title}</h1>
      <p>{site.tagline}</p>
      <nav>
        {navTargets.map((page) => (
          <Link key={page} href={`/${page}`} style={{ marginRight: "1rem" }}>
            {page}
          </Link>
        ))}
      </nav>
    </main>
  );
}
