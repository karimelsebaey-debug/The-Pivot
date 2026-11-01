/**
 * Concept Projects — the single source of truth for the work shown on the
 * homepage hero, the services/thinking sections and /selected-work.
 *
 * Every project here is a self-initiated concept made to show craft and
 * range. None of them are client commissions, and no results are claimed.
 * Brief / direction / deliverables only describe what the media actually shows.
 */

const CDN = 'https://res.cloudinary.com/dn21xgyhb'

export type MediaItem = {
  url: string
  type: 'image' | 'video'
  /** Optional poster for videos (shown before playback and under reduced motion). */
  poster?: string
  /** Short description of the frame, used as alt text. */
  alt?: string
}

export type ServiceGroup = 'brand' | 'digital' | 'film'

export type CaseStudy = {
  slug: string
  title: string
  /** Short, readable service label for cards (e.g. "Website"). */
  serviceType: string
  /** Comma-separated service tags, kept from the original data. */
  tags: string
  group: ServiceGroup
  brief: string
  direction: string
  deliverables: string[]
  /** Related service page for this project. */
  serviceHref: string
  main: MediaItem
  gallery: MediaItem[]
  /** Optional per-tile aspect-ratio override (raw CSS ratio, e.g. '4/3'), one per gallery item. Defaults to '3/2'. */
  galleryAspects?: string[]
  /** Optional custom column layout: each inner array is a column of gallery indices. */
  galleryLayout?: number[][]
  /** Media used on the homepage hero columns. Chosen to read well small. */
  heroMedia: MediaItem[]
}

/** Cloudinary original — `path` includes the version segment. */
const img = (path: string, alt?: string): MediaItem => ({ url: `${CDN}/image/upload/${path}`, type: 'image', alt })
const vid = (path: string, alt?: string): MediaItem => ({
  url: `${CDN}/video/upload/${path}`,
  type: 'video',
  poster: `${CDN}/video/upload/so_0,f_auto,q_auto,w_1200/${path.replace(/\.mp4$/, '.jpg')}`,
  alt,
})

/**
 * Cloudinary delivery transform for thumbnails: resized, auto format/quality.
 * Local (`/…`) URLs pass through unchanged.
 */
export function thumb(url: string, width = 720): string {
  if (!url.startsWith(CDN)) return url
  return url.replace('/image/upload/', `/image/upload/c_limit,w_${width},f_auto,q_auto/`)
}

const PROJECTS: CaseStudy[] = [
  {
    slug: 'fast-food',
    title: 'Crisp & Co Chicken',
    serviceType: 'Product Film & Ads',
    tags: 'Ad Creative, Social Media Creative',
    group: 'film',
    brief: 'A concept ad set for a fictional fried-chicken brand, made to put the product front and centre across social placements.',
    direction: 'Bright, warm food styling on orange gingham and marble, with close crops that keep texture and crunch in focus.',
    deliverables: ['Short product film', 'Hero spread and product stills'],
    serviceHref: '/services/video-production',
    main: img('v1784240791/the-pivot/card-grid/fast_food/main-card.jpg', 'Fried chicken spread on orange gingham'),
    gallery: [
      img('v1784240783/the-pivot/card-grid/fast_food/1.jpg', 'Glazed chicken wings with dip'),
      vid('v1784240785/the-pivot/card-grid/fast_food/2.mp4', 'Product film of the chicken spread'),
      img('v1784240789/the-pivot/card-grid/fast_food/3.jpg', 'Crispy chicken sandwich and fries'),
      img('v1784240790/the-pivot/card-grid/fast_food/4.jpg', 'Chicken tenders with sauces'),
    ],
    heroMedia: [
      { url: '/videos/loop/fast-food-2.mp4', type: 'video', poster: '/images/posters/fast-food-2.jpg', alt: 'Product film of the chicken spread' },
      img('v1784240789/the-pivot/card-grid/fast_food/3.jpg', 'Crispy chicken sandwich and fries'),
    ],
  },
  {
    slug: 'website',
    title: 'TOYOU',
    serviceType: 'Website',
    tags: 'Web Design',
    group: 'digital',
    brief: 'A concept e-commerce website for a fictional storage-goods brand.',
    direction: 'Editorial layout with serif headlines, soft pastels and product photography given room to breathe.',
    deliverables: ['Homepage', 'Brand story page', 'Product page', 'Product listing'],
    serviceHref: '/services/web-design',
    main: img('v1784335021/the-pivot/card-grid/website/main-card.jpg', 'TOYOU homepage hero with storage boxes'),
    gallery: [
      img('v1784335395/the-pivot/card-grid/website/1.jpg', 'TOYOU homepage, desktop'),
      img('v1784335396/the-pivot/card-grid/website/2.jpg', 'TOYOU brand story page'),
      img('v1784335398/the-pivot/card-grid/website/3.jpg', 'TOYOU product page'),
      img('v1784335400/the-pivot/card-grid/website/4.jpg', 'TOYOU product listing'),
    ],
    galleryAspects: ['4/3', '3/4', '3/4', '3/4'],
    heroMedia: [
      img('v1784335021/the-pivot/card-grid/website/main-card.jpg', 'TOYOU homepage hero with storage boxes'),
      img('v1784335398/the-pivot/card-grid/website/3.jpg', 'TOYOU product page'),
    ],
  },
  {
    slug: 'illustration-design',
    title: 'BillBrain',
    serviceType: 'Brand & Illustration',
    tags: 'Illustration Design, Branding Services',
    group: 'brand',
    brief: 'A concept identity and illustration system for a fictional bill-tracking fintech app.',
    direction: 'Deep green with mint and lilac accents, friendly line illustration and rounded UI, carried from the app into print and merchandise.',
    deliverables: ['Logo', 'App UI screens', 'Illustration set', 'Social ad layouts', 'Branded merchandise box', 'Card motion clip'],
    serviceHref: '/services/branding-services',
    main: img('v1784240801/the-pivot/card-grid/illustration-design/main-card.jpg', 'BillBrain branded merchandise box'),
    gallery: [
      vid('v1784240794/the-pivot/card-grid/illustration-design/3.mp4', 'BillBrain card motion clip'),
      img('v1784240793/the-pivot/card-grid/illustration-design/2.jpg', 'BillBrain social layout'),
      img('v1784240792/the-pivot/card-grid/illustration-design/1.jpg', 'BillBrain logo'),
      img('v1784240795/the-pivot/card-grid/illustration-design/4.jpg', 'BillBrain app screen'),
      img('v1784240796/the-pivot/card-grid/illustration-design/5.jpg', 'BillBrain campaign portrait'),
      img('v1784240798/the-pivot/card-grid/illustration-design/6.jpg', 'BillBrain onboarding screens'),
      img('v1784240799/the-pivot/card-grid/illustration-design/7.jpg', 'BillBrain illustration'),
      img('v1784240800/the-pivot/card-grid/illustration-design/8.jpg', 'BillBrain social ad layouts'),
    ],
    heroMedia: [
      img('v1784240801/the-pivot/card-grid/illustration-design/main-card.jpg', 'BillBrain branded merchandise box'),
      { url: '/videos/loop/illustration-3.mp4', type: 'video', poster: '/images/posters/illustration-3.jpg', alt: 'BillBrain card motion clip' },
      img('v1784240798/the-pivot/card-grid/illustration-design/6.jpg', 'BillBrain onboarding screens'),
    ],
  },
  {
    slug: 'app-design',
    title: 'NEXUS',
    serviceType: 'App Design',
    tags: 'Product Design, UX/UI',
    group: 'digital',
    brief: 'A concept fitness app for a fictional brand, NEXUS Fit: onboarding, activity tracking and progress in one mobile experience.',
    direction: 'Teal and navy on bright white, with large type and rounded data visuals so stats read at a glance.',
    deliverables: ['Mobile app UI (onboarding, features, dashboard, plans, progress)', 'App-store promotional visuals'],
    serviceHref: '/services/product-design',
    main: img('v1784387146/the-pivot/card-grid/app_design/main-card.jpg', 'NEXUS Fit app screens'),
    gallery: [
      img('v1784387128/the-pivot/card-grid/app_design/1.jpg', 'NEXUS key features screen'),
      img('v1784387134/the-pivot/card-grid/app_design/2.jpg', 'NEXUS stats and progress screen'),
      img('v1784387139/the-pivot/card-grid/app_design/3.jpg', 'NEXUS dashboard screen'),
      img('v1784387143/the-pivot/card-grid/app_design/4.jpg', 'NEXUS download screen'),
    ],
    heroMedia: [
      img('v1784387139/the-pivot/card-grid/app_design/3.jpg', 'NEXUS dashboard screen'),
      img('v1784387128/the-pivot/card-grid/app_design/1.jpg', 'NEXUS key features screen'),
    ],
  },
  {
    slug: 'jewelry-brand',
    title: 'Luminaire',
    serviceType: 'Jewelry Film & Stills',
    tags: 'Video Production, AI-Powered Creative',
    group: 'film',
    brief: 'A concept campaign for a fictional fine-jewelry label, focused on how the pieces look worn and up close.',
    direction: 'Soft natural light, warm neutrals and close detail on metal and stone, set against a black-background product still.',
    deliverables: ['Lifestyle and detail stills', 'Product still on black', 'Short fashion film'],
    serviceHref: '/services/video-production',
    main: img('v1784240810/the-pivot/card-grid/jewelry_brand/main-card.jpg', 'Gold rings and pearl bracelet on a hand'),
    gallery: [
      img('v1784240803/the-pivot/card-grid/jewelry_brand/1.jpg', 'Luminaire lifestyle stills'),
      img('v1784240804/the-pivot/card-grid/jewelry_brand/2.jpg', 'Luminaire title still'),
      img('v1784240806/the-pivot/card-grid/jewelry_brand/3.jpg', 'Diamond bracelet on black'),
      vid('v1784240808/the-pivot/card-grid/jewelry_brand/4.mp4', 'Luminaire fashion film'),
    ],
    heroMedia: [
      img('v1784240810/the-pivot/card-grid/jewelry_brand/main-card.jpg', 'Gold rings and pearl bracelet on a hand'),
      img('v1784240806/the-pivot/card-grid/jewelry_brand/3.jpg', 'Diamond bracelet on black'),
    ],
  },
  {
    slug: 'yogurt',
    title: 'Field & Forage',
    serviceType: 'Brand & Motion',
    tags: 'Branding Services, Motion Design, AI-Powered Creative',
    group: 'brand',
    brief: 'A concept brand world for a fictional artisan yogurt line, built around farm-fresh ingredients.',
    direction: 'Golden-hour light, rustic wood and fresh fruit, with the bottle label setting an earthy, handcrafted tone.',
    deliverables: ['Short product film', 'Product and ingredient stills'],
    serviceHref: '/services/motion-design',
    main: img('v1784240833/the-pivot/card-grid/yogurt/main-card.jpg', 'Field & Forage yogurt bottle on a farmhouse table'),
    gallery: [
      vid('v1784240828/the-pivot/card-grid/yogurt/1.mp4', 'Field & Forage product film'),
      img('v1784240830/the-pivot/card-grid/yogurt/2.jpg', 'Yogurt bowl with fruit and granola'),
      img('v1784240831/the-pivot/card-grid/yogurt/3.jpg', 'Berry jam and bread'),
      img('v1784240832/the-pivot/card-grid/yogurt/4.jpg', 'Wildflower honey jar'),
    ],
    heroMedia: [
      img('v1784240833/the-pivot/card-grid/yogurt/main-card.jpg', 'Field & Forage yogurt bottle on a farmhouse table'),
      img('v1784240830/the-pivot/card-grid/yogurt/2.jpg', 'Yogurt bowl with fruit and granola'),
    ],
  },
  {
    slug: 'ugc-unboxing',
    title: 'Lumière Collection',
    serviceType: 'UGC Content',
    tags: 'Video Production, Social Media Creative, AI-Powered Creative',
    group: 'film',
    brief: 'A concept UGC-style unboxing for a fictional beauty gift set, made for organic social.',
    direction: 'Blush and cream with bright ribbon accents; flat-lays and hands-on moments that feel personal rather than staged.',
    deliverables: ['UGC-style unboxing video', 'Flat-lay and unboxing stills'],
    serviceHref: '/services/ai-powered-creative',
    main: img('v1784288914/the-pivot/card-grid/ugc_unboxing/main-card.jpg', 'Lumière gift set unboxing'),
    gallery: [
      img('v1784240817/the-pivot/card-grid/ugc_unboxing/1.jpg', 'Lumière gift set flat-lay'),
      vid('v1784288910/the-pivot/card-grid/ugc_unboxing/2.mp4', 'Lumière unboxing video'),
      img('v1784240820/the-pivot/card-grid/ugc_unboxing/3.jpg', 'Hands unboxing the Lumière set'),
      img('v1784240821/the-pivot/card-grid/ugc_unboxing/4.jpg', 'Lumière portrait still'),
    ],
    heroMedia: [
      img('v1784240817/the-pivot/card-grid/ugc_unboxing/1.jpg', 'Lumière gift set flat-lay'),
      img('v1784240820/the-pivot/card-grid/ugc_unboxing/3.jpg', 'Hands unboxing the Lumière set'),
    ],
  },
  {
    slug: 'saas',
    title: 'Saas Pro',
    serviceType: 'Web & Product Design',
    tags: 'Web Design, Product Design',
    group: 'digital',
    brief: 'A concept SaaS product and its marketing site, from landing page to working dashboards.',
    direction: 'Light, airy interface with green accents and bold headline type; data views kept calm and readable.',
    deliverables: ['Landing page', 'Dashboard UI (project board, analytics, sales pipeline)'],
    serviceHref: '/services/web-design',
    main: img('v1784240816/the-pivot/card-grid/saas/main-card.jpg', 'Saas Pro landing page'),
    gallery: [
      img('v1784240812/the-pivot/card-grid/saas/1.jpg', 'Saas Pro project board'),
      img('v1784240813/the-pivot/card-grid/saas/2.jpg', 'Saas Pro analytics dashboard'),
      img('v1784240815/the-pivot/card-grid/saas/3.jpg', 'Saas Pro sales pipeline'),
    ],
    // Not on the homepage hero: its screens include small portrait avatars
    // that still need the hijab review (see the delivery report).
    heroMedia: [],
  },
]

/** Display order on /selected-work (unchanged from the original gallery). */
const ORDER = ['app-design', 'fast-food', 'illustration-design', 'jewelry-brand', 'saas', 'ugc-unboxing', 'website', 'yogurt']

export const CASE_STUDIES: CaseStudy[] = ORDER.map((slug) => PROJECTS.find((p) => p.slug === slug)!).filter(Boolean)

/**
 * Homepage hero cards: one piece per project in turn, so neighbouring cards
 * come from different concepts. Order follows PROJECTS (strongest first).
 */
export const HERO_CARDS: { id: string; slug: string; title: string; serviceType: string; media: MediaItem }[] = (() => {
  const out: { id: string; slug: string; title: string; serviceType: string; media: MediaItem }[] = []
  const depth = Math.max(...PROJECTS.map((p) => p.heroMedia.length))
  for (let i = 0; i < depth; i++) {
    for (const p of PROJECTS) {
      const media = p.heroMedia[i]
      if (media) out.push({ id: `${p.slug}-${i}`, slug: p.slug, title: p.title, serviceType: p.serviceType, media })
    }
  }
  return out
})()

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return PROJECTS.find((c) => c.slug === slug)
}
