export interface CaseStudy {
  id: string;
  num: string;
  title: string;
  type: string;
  services: string;
  description: string;
  image: string;
  video?: string;
  caption: string;
  tilt?: string;
}

export const HERO_POSTER = 'https://diegogomes.nl/media/hero/dg-hero-desktop-16x9-poster.jpg';
export const ABOUT_POSTER = 'https://diegogomes.nl/media/about-poster.webp';
export const ABOUT_VIDEO = 'https://diegogomes.nl/media/about-clip.mp4';
export const FILM_POSTER = 'https://diegogomes.nl/media/film-16x9-poster.webp';

export const CASES: CaseStudy[] = [
  {
    id: 'vetsocial',
    num: '01 / 06',
    title: 'Vetsocial',
    type: 'Performance creative Internship',
    services: 'Ad creative, Statics, Video, Meta',
    description:
      'In-house ad designer at Vetsocial, the creative performance partner of ambitious e-commerce and DTC brands. 960+ statics and videos, €270K+ in revenue at a 5.11 average ROAS.',
    image: 'https://diegogomes.nl/work/vetsocial-1.webp',
    caption: 'FIG. 01 — Vetsocial Meta Ads',
    tilt: '-rotate-1',
  },
  {
    id: 'earbuds',
    num: '02 / 06',
    title: 'Earbuds Restore',
    type: 'Branding & Shopify store',
    services: 'Branding, Logo design, Shopify development',
    description:
      'The brand and the Shopify store of Earbuds Restore, the place for single earbuds and cases: a mark drawn from the letter e, one clean blue, and a shop built around finding your part. After the rebrand, monthly sales grew almost tenfold, from around €1,600 to over €15,000.',
    image: 'https://diegogomes.nl/work/er-poster.webp',
    video: 'https://diegogomes.nl/work/reel/er-show3-hd.mp4',
    caption: 'Earbuds Restore / Logo mark',
    tilt: 'rotate-1',
  },
  {
    id: 'fabio',
    num: '03 / 06',
    title: 'Fabio Capri',
    type: 'Artist website',
    services: 'Web design, Development, 3D & motion',
    description:
      'A website for the artist Fabio Capri, built like a record: a wall of his covers, a turntable that plays the single, every song and video one scroll away.',
    image: 'https://diegogomes.nl/work/fabio-1.webp',
    video: 'https://diegogomes.nl/work/reel/fabio-show4-hd.mp4',
    caption: 'FIG. 03 — Fabio Capri',
    tilt: '-rotate-1',
  },
  {
    id: 'explore',
    num: '04 / 06',
    title: 'Explore',
    type: 'Mobile app',
    services: 'Mobile design, Gamification, UI/UX',
    description:
      'A navigation app that turns De Baarsjes into a game. Challenges, badges and leaderboards for discovering local routes.',
    image: 'https://diegogomes.nl/work/explore-1.webp',
    caption: 'FIG. 04 — Explore App',
    tilt: 'rotate-1',
  },
  {
    id: 'lua',
    num: '05 / 06',
    title: 'LUA',
    type: 'Brand identity',
    services: 'Branding, Styling, Socials, UI/UX',
    description:
      'A premium wellness brand for anti-stress supplements. Calm, minimal compositions that keep luxury from feeling cold.',
    image: 'https://diegogomes.nl/work/lua-1.webp',
    caption: 'FIG. 05 — LUA Identity',
    tilt: '-rotate-1',
  },
  {
    id: 'film',
    num: '06 / 06',
    title: 'Brand Film',
    type: 'Personal brand film',
    services: 'Motion, AI video, Editing',
    description:
      'My personal brand film and the blueprint of this website. Eight chapters in eighteen seconds, from HELLO to SIGNATURE.',
    image: 'https://diegogomes.nl/media/film-16x9-poster.webp',
    caption: 'FIG. 06 — Brand Film',
    tilt: 'rotate-1',
  },
];

export const SERVICES_LIST = [
  {
    num: '01',
    title: 'AI content',
    desc: 'Campaign visuals and content series, generated, art directed and finished by hand.',
    tools: 'Claude, Image generation, Node-based workflows',
    href: '#film',
  },
  {
    num: '02',
    title: 'Brand identity',
    desc: 'Logos, type, colour and the system that keeps them consistent everywhere they show up.',
    tools: 'Branding, Styling, Guidelines',
    href: '#lua',
  },
  {
    num: '03',
    title: 'Motion & AI video',
    desc: 'Brand films and edits that cut on the beat, like the one this site is built on.',
    tools: 'Motion design, AI video, Editing',
    href: '#film',
  },
  {
    num: '04',
    title: 'Paid social creatives',
    desc: 'Thumb-stopping ads in every format and every size a campaign needs.',
    tools: 'Meta, Statics, Video',
    href: '#vetsocial',
  },
  {
    num: '05',
    title: 'UI/UX & web',
    desc: 'Apps, sales pages and sites, from the first wireframe to a live build in Framer or Webflow.',
    tools: 'Figma, Framer, Webflow',
    href: '#explore',
  },
];

export const STACK_TOOLS = [
  'Claude',
  'ChatGPT',
  'Figma',
  'Midjourney',
  'Higgsfield',
  'Magnific',
  'Figma Weave',
  'Framer',
  'Webflow',
  'Meta',
  'Adobe',
  'Node workflows',
];

export const EXPERIENCE = [
  { years: '2026–', role: 'Fugaz Agency', sub: 'Co-founder' },
  { years: '2026–', role: 'Vetsocial', sub: 'Creative designer' },
  { years: '2023–27', role: 'Mediacollege Amsterdam', sub: 'E-commerce design, student' },
  { years: '2024', role: 'Fiverr', sub: 'Freelance UI/UX' },
];
