import { notFound } from "next/navigation";
import { currentSite } from "@/sites";

export default function PricingPage() {
  const site = currentSite();
  if (!site.enabledPages.includes("pricing")) notFound();

  return (
    <main>
      <h1>Pricing — {site.title}</h1>
      <ul>
        <li>Hobby — free</li>
        <li>Pro — $19/mo</li>
      </ul>
    </main>
  );
}
