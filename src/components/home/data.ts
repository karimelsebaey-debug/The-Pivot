/* Content for the homepage and the prices page. Prices: Kimo's final 2026 list (13 Dec 2026). */

export type Media = {
  /** looping tile uses <id>-loop.mp4; the viewer plays the full film with sound */
  l?: 1
  /** a still image instead of a video */
  i?: 1
  /** a real client commission */
  client?: 1
  k: string
  t: string
  n: string
}

export const M: Record<string, Media> = {
  fikra: { l: 1, k: 'Spokesperson ad', t: 'Fikra', n: 'An ad for The Pivot itself: a presenter walks through how an ad is built, from the script to the last shot.' },
  'aurelia-film': { l: 1, k: 'Jewellery commercial', t: 'Aurelia Gold', n: 'A commercial for a 21K gold jewellery line.' },
  crunch916: { l: 1, k: 'Cut-paper motion', t: 'Crunch Box', n: 'Cut-paper motion graphics for a fried-chicken brand, cut for Reels.' },
  crunch169: { l: 1, k: 'Cut-paper motion', t: 'Crunch Box', n: 'Cut-paper motion graphics for a fried-chicken brand, the wide cut.' },
  talkinghead: { l: 1, k: 'Talking-head ad', t: 'Straight to camera', n: 'A presenter speaks to camera, with Arabic captions that move with the voice.' },
  seiko: { l: 1, k: 'Product film', t: 'Dive watch', n: 'A turning product film that shows every detail of a sports watch.' },
  villa: { l: 1, k: 'Kinetic type ad', t: 'Sea-view villa', n: 'A real-estate ad where Arabic type moves with the camera.' },
  selfie: { l: 1, k: 'UGC selfie', t: 'First bite', n: 'A phone-shot first-bite review for a burger, filmed in the car.' },
  'rahhal-film': { l: 1, k: 'Cinematic ad film', t: 'Rahhal', n: 'A cinematic car ad shot in the desert.' },
  'porta-film': { l: 1, client: 1, k: 'Client project', t: 'Porta Espresso Bar', n: 'A 32-second ad for an espresso bar and its menu.' },
  'riwaq-social': { l: 1, k: 'Social media design', t: 'Riwaq', n: 'Social posts in motion for the Riwaq coffee rebrand.' },
  overdose: { l: 1, k: 'Product commercial', t: 'Overdose', n: 'A 15-second commercial for a hot-chicken burger.' },
  niroufo: { l: 1, k: 'UGC product demo', t: 'Niroufo', n: 'A presenter tries a cordless vacuum at home and gives her honest take.' },
  lipbalm: { l: 1, k: 'UGC review', t: 'Lip balm', n: 'A selfie-style review of a lip balm, in the presenter’s own words.' },
  robogeex: { l: 1, client: 1, k: 'Client project', t: 'RoboGeex', n: 'A cut from a 60-second animated ad for a robotics and coding academy for kids.' },
  jias: { l: 1, client: 1, k: 'Client project', t: 'Jias Print', n: 'A presenter shows every print product, from business cards to catalogues.' },
  nona: { l: 1, k: 'Jewellery film', t: 'Since 1975', n: 'One bracelet passed through three generations. A mock-up film for a jewellery house.' },
  website: { k: 'Website design', t: 'Landing page', n: 'A conversion landing page, shown as it scrolls.' },
  saas: { k: 'Website design', t: 'Saas Pro', n: 'Landing page for a fictional SaaS product.' },
  website2: { k: 'Website design', t: 'Saas Pro sections', n: 'Feature, comparison and offer sections for the same site.' },
  billboard: { k: 'Motion graphics', t: 'Out-of-home spot', n: 'An animated billboard placement for an app launch.' },
  dataviz: { k: 'Motion graphics', t: 'Data in motion', n: 'Animated charts for a campaign report.' },
  riwaq: { i: 1, k: 'Rebranding', t: 'Riwaq', n: 'Same coffee, a different feeling: a deeper, warmer pack with an arch that reflects the name.' },
}

/** hero columns of looping work */
export const COLS = [
  ['fikra', 'aurelia-film', 'website', 'crunch916', 'talkinghead', 'seiko'],
  ['villa', 'selfie', 'rahhal-film', 'saas', 'porta-film', 'riwaq-social'],
  ['overdose', 'niroufo', 'jias', 'dataviz', 'lipbalm', 'billboard'],
]

/** tile shape: tall for vertical films with type, shorter for product loops */
export const H: Record<string, string> = {
  fikra: '9/14', 'aurelia-film': '3/4', website: '4/5', crunch916: '3/4', talkinghead: '9/14', seiko: '4/5',
  villa: '9/14', selfie: '3/4', 'rahhal-film': '4/5', saas: '4/5', 'porta-film': '3/4', 'riwaq-social': '9/14',
  overdose: '3/4', niroufo: '9/14', jias: '3/4', dataviz: '1/1', lipbalm: '3/4', billboard: '1/1',
}

export const UGC = ['niroufo', 'lipbalm', 'selfie', 'talkinghead']

export const SERVICES = [
  { h: 'Ads', k: 'From $9', m: 'overdose', p: '2D and 3D motion, character animation, explainers, AI UGC, ASMR, product commercials and premium productions. Every ad includes the concept, script, storyboard, production and edit.', d: ['Motion graphics ads', '3D ads', 'UGC ads', 'Product commercials'] },
  { h: 'Motion and design', k: 'From $4', m: 'crunch916', p: 'A consistent look on every platform, from the animated logo to the box on the shelf.', d: ['Logo animation', 'Social media designs', 'AI product photos', 'Print and packaging'] },
  { h: 'Campaigns and ideas', k: 'From $4', m: 'fikra', p: 'One clear message first, then we test, write and deliver.', d: ['Ad concept and script', 'Ad testing', 'Copywriting', 'Voice-over'] },
  { h: 'Brand identity', k: 'From $24', m: 'riwaq', p: 'A distinctive logo and a full identity that reflects who you are, or a rebrand that keeps what your audience already knows.', d: ['Logo and identity', 'Rebranding', 'Brand book', 'Company profile'] },
  { h: 'Social media and reels', k: 'From $9', m: 'riwaq-social', p: 'Everything your account needs to post on schedule: monthly reels, a ready plan, and editing for your videos.', d: ['Monthly management', 'Reels', 'Content plan', 'Video editing'] },
  { h: 'Websites', k: 'From $4', m: 'website2', p: 'A clear digital front on every device that leads visitors to one next step.', d: ['Landing page', 'Company website', 'Website care', 'YouTube kit'] },
]

export const DURATIONS = ['15s', '30s', '60s', '90s', 'Each extra min']

type Price = [number, number] | null
export const ADS: { t: string; hot?: 1; d: string; p: Price[] }[] = [
  { t: '2D motion graphics ad', hot: 1, d: 'Animated graphics and type that get your idea across clearly.', p: [[14, 14], [17, 17], [28, 28], [42, 42], [17, 17]] },
  { t: '3D ad', d: 'Your product in 3D with cinematic angles.', p: [[29, 29], [58, 58], [145, 145], [232, 232], [174, 174]] },
  { t: '2D character animation', d: 'Characters drawn for your brand tell the story of your ad.', p: [[11, 11], [19, 19], [34, 34], [50, 50], [31, 31]] },
  { t: 'Explainer video', d: 'Explains your service, app or product simply. Starts at 30 seconds.', p: [null, [9, 9], [18, 18], [25, 25], [14, 14]] },
  { t: 'AI UGC ad', hot: 1, d: 'An AI presenter shows your product in a natural way.', p: [[9, 9], [14, 14], [19, 19], [25, 25], [15, 15]] },
  { t: 'ASMR ad', d: 'Close-up sound and shots that bring out product detail.', p: [[9, 9], [17, 17], [25, 25], [34, 34], [21, 21]] },
  { t: 'Product commercial', d: 'Fast, eye-catching product shots ready for paid ads.', p: [[14, 14], [18, 18], [32, 32], [46, 46], [28, 28]] },
  { t: 'Premium ad', d: 'Cinematic, high-end production at the level of global brands.', p: [[60, 60], [100, 100], [200, 200], [300, 300], [200, 200]] },
]

type Tier = { h: string; for: string; w: number; n: number; tag?: string; top?: 1 }
export type TierGroup = { pick: string; per?: string; note: string; items: string[]; t: Tier[] }

export const TIERS: Record<'identity' | 'rebrand' | 'social', TierGroup> = {
  identity: {
    pick: 'Brand identity',
    note: '<b>Every identity includes</b> logo files in every format you need, a colour and type system, and agreed revision rounds. Each package includes everything in the one before it.',
    items: ['Logo design', 'Logo files in every format', 'Business card, letterhead and a banner', 'Full identity', 'Brand guidelines'],
    t: [
      { h: 'Logo', for: 'A new brand that needs a strong logo.', w: 24, n: 2 },
      { h: 'Core identity', for: 'A logo plus the first pieces you need to start publishing.', w: 49, n: 3 },
      { h: 'Full identity', for: 'A brand ready to appear everywhere.', w: 109, tag: 'Most complete', n: 5, top: 1 },
    ],
  },
  rebrand: {
    pick: 'Brand identity',
    note: '<b>Example:</b> Riwaq coffee. Same coffee, a different feeling: from a plain traditional pack to a deeper, warmer identity with an arch that reflects the name. Concept by The Pivot team.',
    items: ['Review and recommendations', 'Logo development', 'Identity update', 'New visual system', 'Brand guidelines'],
    t: [
      { h: 'Identity review', for: 'A report on what works and what needs to change.', w: 30, n: 1 },
      { h: 'Identity development', for: 'We update the logo and identity and keep their spirit.', w: 90, n: 3 },
      { h: 'Full rebuild', for: 'A new visual system with a usage guide.', w: 150, tag: 'Most complete', n: 5, top: 1 },
    ],
  },
  social: {
    pick: 'Social media',
    per: '/mo',
    note: '<b>Monthly plans.</b> We work on reel ideas and hooks, reading your account’s performance and algorithm changes, and a clear posting calendar. Results vary by market; we do not guarantee follower numbers.',
    items: ['Monthly content plan', 'Performance reading and growth ideas', '12 designs in your brand', '4 ready-to-post reels', 'Posting schedule', 'Monthly performance report'],
    t: [
      { h: 'Plan', for: 'A fresh plan every month; your team runs it.', w: 20, n: 2 },
      { h: 'Growth', for: 'The plan plus designs ready to post all month.', w: 62, n: 3 },
      { h: 'Full management', for: 'We run the account: content, reels, posting and a report.', w: 104, tag: 'Most complete', n: 6, top: 1 },
    ],
  },
}

export const WEB: { h: string; tag?: string; p: string; from: number; per?: string; l?: string[] }[] = [
  { h: 'Landing page', p: 'One simple, focused page for a product or offer, on every device. We can write the copy too.', from: 14 },
  { h: 'Company website', p: 'A multi-page site that presents your brand and services on every device.', from: 14, l: ['Home, about, services and contact pages', 'Your brand throughout', 'Agreed revision rounds'] },
  { h: 'Website care', p: 'Updates, maintenance and backups. Hosting and domain stay on your account.', from: 4, per: '/mo' },
  { h: 'YouTube kit', tag: 'Most requested', p: 'Thumbnails that get clicks, a channel cover, an intro and an outro.', from: 9 },
]

export const IDX: [string, string, number][] = [
  ['Logo animation', 'Up to 10 seconds', 9],
  ['Social media designs', 'One design or a monthly set', 4],
  ['AI product photos', 'Sets of 5, 10 or 20 photos', 20],
  ['Print and packaging', 'One design or a set, with an optional 3D preview', 14],
  ['Ad concept and script', '3 directions and a script, up to a full month’s campaign plan', 24],
  ['Ad testing pack', '3, 6 or 10 versions of one ad', 27],
  ['Copywriting', 'Ad copy in 3 versions, captions or a website page', 9],
  ['Voice-over', 'Arabic dialects or other languages, from 30 seconds', 4],
  ['Monthly reels', '4, 8 or 12 reels a month', 36],
  ['30-day content plan', 'For one platform or two', 9],
  ['Video editing', 'Reels and shorts up to videos of 3 minutes, priced by length', 9],
  ['Brand book', 'How to use your logo, colours and type', 49],
  ['Company profile', 'Up to 10 or 20 pages', 24],
]

export const TABS: [string, string][] = [['ads', 'Ads'], ['identity', 'Brand identity'], ['rebrand', 'Rebranding'], ['social', 'Social media'], ['web', 'Websites']]

/** Ads tab order: most requested first, Premium last (shown as the dark card) */
export const AD_ORDER = [4, 0, 6, 5, 3, 2, 1, 7]

/** a short looping example on each Ads card, keyed by ADS index: [file in /home, what the clip is]. All clips were frame-checked (no unveiled women). */
export const AD_EX: Record<number, [string, string]> = {
  4: ['selfie-loop', 'First bite, UGC selfie'],
  0: ['crunch169-loop', 'Crunch Box, cut-paper motion'],
  6: ['overdose-loop', 'Overdose, burger commercial'],
  5: ['gourmet', 'Burger close-up'],
  3: ['fikra-loop', 'Fikra, how an ad is built'],
  2: ['robogeex-loop', 'RoboGeex, client project'],
  1: ['card3d', 'Card in 3D'],
  7: ['rahhal-film-loop', 'Rahhal, cinematic car ad'],
}

export const WHATSAPP = 'https://wa.me/201107421749'
