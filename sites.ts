export const SITE_IDS = ["alpha", "beta", "gamma"] as const;

export type SiteId = (typeof SITE_IDS)[number];

export type Page = "home" | "about" | "pricing" | "blog";

export interface SiteConfig {
  id: SiteId;
  title: string;
  tagline: string;
  theme: "light" | "dark";
  enabledPages: readonly Page[];
}

const REGISTRY: Record<SiteId, SiteConfig> = {
  alpha: {
    id: "alpha",
    title: "Alpha — Developer Tools",
    tagline: "Sharp tools for solo developers.",
    theme: "dark",
    enabledPages: ["home", "about", "blog"],
  },
  beta: {
    id: "beta",
    title: "Beta — Indie Game Devs",
    tagline: "Ship small games. Fast.",
    theme: "light",
    enabledPages: ["home", "about", "pricing"],
  },
  gamma: {
    id: "gamma",
    title: "Gamma — Type-Safe APIs",
    tagline: "Pydantic-grade contracts in TypeScript.",
    theme: "light",
    enabledPages: ["home", "blog"],
  },
};

function isSiteId(value: string | undefined): value is SiteId {
  return typeof value === "string" && (SITE_IDS as readonly string[]).includes(value);
}

export function currentSite(): SiteConfig {
  const raw = process.env.SEO_SITE;
  if (!isSiteId(raw)) {
    throw new Error(
      `SEO_SITE="${raw}" is not a known site. Valid: ${SITE_IDS.join(", ")}`
    );
  }
  return REGISTRY[raw];
}
