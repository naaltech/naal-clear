import type { APIRoute } from "astro"
import { partnerPath, partners, routes } from "@/lib/site"

const pages = [
  { path: routes.home, changeFrequency: "weekly", priority: 1 },
  { path: routes.project, changeFrequency: "monthly", priority: 0.9 },
  { path: routes.mobilities, changeFrequency: "monthly", priority: 0.8 },
  { path: routes.guide, changeFrequency: "monthly", priority: 0.8 },
  { path: routes.quiz, changeFrequency: "monthly", priority: 0.7 },
  { path: routes.gallery, changeFrequency: "weekly", priority: 0.7 },
  ...partners.map((partner) => ({ path: partnerPath(partner.slug), changeFrequency: "monthly", priority: 0.6 })),
]

export const GET: APIRoute = ({ site }) => {
  const lastModified = new Date().toISOString()
  const urls = pages.map(
    (page) =>
      `<url><loc>${new URL(page.path, site)}</loc><lastmod>${lastModified}</lastmod><changefreq>${page.changeFrequency}</changefreq><priority>${page.priority}</priority></url>`
  )

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } }
  )
}
