import type { APIRoute } from "astro"
import { languages, partnerPath, routes } from "@/lib/i18n"
import { partners } from "@/lib/site"

const priorities = { home: 1, project: 0.9, guide: 0.8, gallery: 0.7 }

const pages = [
  ...Object.entries(routes).flatMap(([key, paths]) =>
    languages.map((lang) => ({ path: paths[lang], changeFrequency: "monthly", priority: priorities[key as keyof typeof priorities] }))
  ),
  ...partners.flatMap((partner) =>
    languages.map((lang) => ({ path: partnerPath(lang, partner.slug[lang]), changeFrequency: "monthly", priority: 0.6 }))
  ),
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
