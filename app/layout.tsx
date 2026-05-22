import type { ReactNode } from "react";
import { currentSite } from "@/sites";

const site = currentSite();

export const metadata = {
  title: site.title,
  description: site.tagline,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme={site.theme}>
      <body>{children}</body>
    </html>
  );
}
