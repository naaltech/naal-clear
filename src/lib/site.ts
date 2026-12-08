import type { Language } from "@/lib/i18n"

export const siteName = "C.L.E.A.R. | Erasmus+ KA210-SCH"

export const surveyUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSczLu_xyU59FAyDKlNbE-PaVkZ6PWKvqntgIYpzCW2SOhUWmA/viewform"

type Localized = Record<Language, string>

export interface SocialLink {
  type: "instagram" | "facebook" | "x"
  url: string
  label: string
}

export interface Partner {
  slug: Localized
  flag: string
  country: Localized
  school: string
  logo: string
  city: Localized
  website: string
  socials: SocialLink[]
  description: Localized
}

export const partners: Partner[] = [
  {
    slug: { tr: "turkiye", en: "turkiye" },
    flag: "🇹🇷",
    country: { tr: "Türkiye", en: "Türkiye" },
    school: "Nevzat Ayaz Anadolu Lisesi",
    logo: "/images/okullar/nevzat-ayaz.webp",
    city: { tr: "Ümraniye, İstanbul", en: "Ümraniye, Istanbul" },
    website: "https://nevzatayazal.meb.k12.tr",
    socials: [
      { type: "instagram", url: "https://www.instagram.com/nevzatayazanadolulisesi_/", label: "@nevzatayazanadolulisesi_" },
    ],
    description: {
      tr: "İstanbul Ümraniye'de bulunan bir Anadolu lisesi. Projeye okulumuzda öğrencilere yapılan tanıtım toplantısıyla başlandı.",
      en: "An Anatolian high school in Ümraniye, Istanbul. The project was launched at our school with an introductory meeting for students.",
    },
  },
  {
    slug: { tr: "finlandiya", en: "finland" },
    flag: "🇫🇮",
    country: { tr: "Finlandiya", en: "Finland" },
    school: "Jussinpekan koulu",
    logo: "/images/okullar/jussinpekan-koulu.webp",
    city: { tr: "Sievi, Finlandiya", en: "Sievi, Finland" },
    website: "https://peda.net/sievi/jussinpekan-koulu",
    socials: [],
    description: {
      tr: "Finlandiya'nın Sievi belediyesinde, 7-9. sınıf öğrencilerine eğitim veren bir ortaokul (yläkoulu).",
      en: "A lower secondary school (yläkoulu) for grades 7–9 in the municipality of Sievi, Finland.",
    },
  },
  {
    slug: { tr: "ispanya", en: "spain" },
    flag: "🇪🇸",
    country: { tr: "İspanya", en: "Spain" },
    school: "CES Vega Media",
    logo: "/images/okullar/ces-vega-media.webp",
    city: { tr: "Alguazas, Murcia, İspanya", en: "Alguazas, Murcia, Spain" },
    website: "https://ces-vegamedia.es",
    socials: [
      { type: "instagram", url: "https://instagram.com/cesvegamedia", label: "@cesvegamedia" },
      { type: "facebook", url: "https://www.facebook.com/CESVegaMedia", label: "CESVegaMedia" },
      { type: "x", url: "https://x.com/cesvegamedia", label: "@cesvegamedia" },
    ],
    description: {
      tr: "1982'de mesleki eğitim merkezi olarak kurulan, bugün okul öncesinden ortaöğretime kadar eğitim veren ve öğretmen kooperatifi tarafından yönetilen bir okul.",
      en: "Founded in 1982 as a vocational training centre, the school now offers education from early years to secondary level and is run by a teachers' cooperative.",
    },
  },
  {
    slug: { tr: "danimarka", en: "denmark" },
    flag: "🇩🇰",
    country: { tr: "Danimarka", en: "Denmark" },
    school: "Hunderupskolen",
    logo: "/images/okullar/hunderupskolen.webp",
    city: { tr: "Odense, Danimarka", en: "Odense, Denmark" },
    website: "https://hunderupskolen.aula.dk",
    socials: [],
    description: {
      tr: "Odense şehir merkezine yakın, anasınıfından 9. sınıfa kadar öğrencisi olan bir devlet okulu (folkeskole). Teknolojiyi her sınıf düzeyinde derslere katmasıyla biliniyor.",
      en: "A public school (folkeskole) close to Odense city centre with pupils from pre-school to grade 9, known for using technology at every grade level.",
    },
  },
]
