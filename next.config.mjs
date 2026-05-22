const seoSite = process.env.SEO_SITE;

if (!seoSite) {
  throw new Error(
    "SEO_SITE env var is required. Run: SEO_SITE=alpha bun run build"
  );
}

const config = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  env: {
    SEO_SITE: seoSite,
  },
};

export default config;
