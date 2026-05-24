import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://procuremind-ai.vercel.app";
  const lastModified = new Date("2026-05-24");

  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/dashboard`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/workflows`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/ai-assistant`, lastModified, changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/agents`, lastModified, changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/approvals`, lastModified, changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/exceptions`, lastModified, changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/analytics`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/settings`, lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];
}
