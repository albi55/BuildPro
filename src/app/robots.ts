import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: ["GPTBot", "ChatGPT-User", "Google-Extended", "ClaudeBot", "Anthropic-ai", "PerplexityBot", "Bytespider", "Applebot-Extended"],
        allow: "/",
      },
    ],
    sitemap: `https://${SITE_CONFIG.domain}/sitemap.xml`,
  };
}
