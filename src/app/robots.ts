import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://ephphathakenya.co.ke/sitemap.xml",
    host: "https://ephphathakenya.co.ke",
  };
}
