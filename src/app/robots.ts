import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/analytics", "/products", "/integrations", "/billing"],
    },
    sitemap: "https://ledger-pulse-five.vercel.app/sitemap.xml",
  };
}
