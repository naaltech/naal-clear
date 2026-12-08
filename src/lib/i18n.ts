import { translations } from "@/lib/translations"

export type Language = "tr" | "en"

export const languages: Language[] = ["tr", "en"]

export type PageKey = "home" | "project" | "guide" | "gallery"

// Her sayfanın iki dildeki adresi. Türkçe kök dizinde, İngilizce /en/ altında.
export const routes: Record<PageKey, Record<Language, string>> = {
  home: { tr: "/", en: "/en/" },
  project: { tr: "/proje/", en: "/en/project/" },
  guide: { tr: "/rehber/", en: "/en/guide/" },
  gallery: { tr: "/galeri/", en: "/en/gallery/" },
}

export const partnerBase: Record<Language, string> = {
  tr: "/ortaklar/",
  en: "/en/partners/",
}

export function partnerPath(lang: Language, slug: string) {
  return `${partnerBase[lang]}${slug}/`
}

export function useTranslations(lang: Language) {
  return translations[lang]
}
