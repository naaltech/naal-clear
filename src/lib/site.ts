export const siteName = "C.L.E.A.R. | Erasmus+ KA210-SCH"

export const surveyUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSczLu_xyU59FAyDKlNbE-PaVkZ6PWKvqntgIYpzCW2SOhUWmA/viewform"

export const aiFrameworkUrl = "https://www.unesco.org/en/articles/ai-competency-framework-students"

export const aiBookletPath = "/files/ai-competency-framework-booklet.pdf"

export const aiBookletTrPath = "/files/yapay-zeka-yetkinlik-cercevesi-kitapcik.pdf"

export interface SocialLink {
  type: "instagram" | "facebook" | "x"
  url: string
  label: string
}

export type PartnerSlug = "turkiye" | "finland" | "spain" | "denmark"

export interface Partner {
  slug: PartnerSlug
  flag: string
  country: string
  school: string
  logo: string
  city: string
  website: string
  socials: SocialLink[]
  description: string
}

export const partners: Partner[] = [
  {
    slug: "turkiye",
    flag: "🇹🇷",
    country: "Türkiye",
    school: "Nevzat Ayaz Anadolu Lisesi",
    logo: "/images/okullar/nevzat-ayaz.webp",
    city: "Ümraniye, Istanbul",
    website: "https://nevzatayazal.meb.k12.tr",
    socials: [
      { type: "instagram", url: "https://www.instagram.com/nevzatayazanadolulisesi_/", label: "@nevzatayazanadolulisesi_" },
    ],
    description: "An Anatolian high school in Ümraniye, Istanbul. The project was launched at our school with an introductory meeting for students.",
  },
  {
    slug: "finland",
    flag: "🇫🇮",
    country: "Finland",
    school: "Jussinpekan koulu",
    logo: "/images/okullar/jussinpekan-koulu.webp",
    city: "Sievi, North Ostrobothnia, Finland",
    website: "https://peda.net/sievi/jussinpekan-koulu",
    socials: [
      { type: "instagram", url: "https://www.instagram.com/jussinpekkasievi/", label: "@jussinpekkasievi" },
    ],
    description: "An upper primary school for grades 7–9 (age 13–16) in the municipality of Sievi, North Ostrobothnia, Finland.",
  },
  {
    slug: "spain",
    flag: "🇪🇸",
    country: "Spain",
    school: "CES Vega Media",
    logo: "/images/okullar/ces-vega-media.webp",
    city: "Alguazas, Murcia, Spain",
    website: "https://ces-vegamedia.es",
    socials: [
      { type: "instagram", url: "https://instagram.com/cesvegamedia", label: "@cesvegamedia" },
      { type: "facebook", url: "https://www.facebook.com/CESVegaMedia", label: "CESVegaMedia" },
      { type: "x", url: "https://x.com/cesvegamedia", label: "@cesvegamedia" },
    ],
    description: "Founded in 1982 as a vocational training centre, the school now offers education from early years to secondary level and is run by a teachers' cooperative.",
  },
  {
    slug: "denmark",
    flag: "🇩🇰",
    country: "Denmark",
    school: "Hunderupskolen",
    logo: "/images/okullar/hunderupskolen.webp",
    city: "Odense, Denmark",
    website: "https://hunderupskolen.aula.dk",
    socials: [],
    description: "A public school (folkeskole) close to Odense city centre with pupils from pre-school to grade 9, known for using technology at every grade level.",
  },
]

export const routes = {
  home: "/",
  project: "/project/",
  mobilities: "/mobilities/",
  guide: "/guide/",
  quiz: "/games/clear-or-not/",
  gallery: "/gallery/",
}

export const navigation = [
  { name: "Home", href: routes.home },
  { name: "Project", href: routes.project },
  { name: "Mobilities", href: routes.mobilities },
  { name: "Media Guide", href: routes.guide },
  { name: "Quiz", href: routes.quiz },
  { name: "Gallery", href: routes.gallery },
]

export function partnerPath(slug: string) {
  return `/partners/${slug}/`
}
