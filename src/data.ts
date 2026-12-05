import {
  siClaude, siCloudflare, siDjango, siErpnext, siExpress, siFrappe, siGit, siJavascript, siLinux,
  siMongodb, siMysql, siNextdotjs, siNginx, siNodedotjs, siOllama, siPython, siReact, siSage,
  siTailwindcss, siTypescript, siUpwork, type SimpleIcon,
} from 'simple-icons'

// what BrandIcon needs; simple-icons entries fit it
export type Brand = Pick<SimpleIcon, 'title' | 'path' | 'hex'>

// simple-icons dropped Oracle: its ring mark, drawn on a 24px grid (inner loop wound the other way to cut the hole)
export const oracle: Brand = {
  title: 'Oracle',
  hex: 'C74634',
  path: 'M7 6h10a6 6 0 0 1 0 12H7a6 6 0 0 1 0-12zm0 2.6a3.4 3.4 0 0 0 0 6.8h10a3.4 3.4 0 0 0 0-6.8z',
}

export const CV_PATH = '/Hycinth-Godswill-CV.pdf'

// w/h are the files' real pixel sizes, so the page doesn't jump while images load
export const photos = {
  hero: { src: '/photos/coding.jpg', alt: "Hycinth God'swill working at a laptop", w: 960, h: 1280 },
  horse: { src: '/photos/horse.jpg', alt: "Hycinth God'swill riding a decorated horse", w: 667, h: 1000 },
  hackathon: { src: '/photos/hackathon.jpg', alt: "Hycinth God'swill with a friend at Wema Bank Hackaholics 7.0", w: 810, h: 1080 },
  portrait: { src: '/photos/portrait.jpg', alt: "Hycinth God'swill smiling behind a laptop", w: 607, h: 1080 },
  graduationStanding: { src: '/photos/graduation-standing.jpg', alt: "Hycinth God'swill in academic gown and cap", w: 880, h: 1100 },
  graduationSeated: { src: '/photos/graduation-seated.jpg', alt: "Hycinth God'swill seated in a suit and graduation hood", w: 880, h: 1100 },
  certificate: { src: '/photos/sage-x3-certificate.png', alt: 'Sage University certificate: Sage X3 Certified Developer Assessment, score 87%, 15 October 2026', w: 2100, h: 1623 },
}

export const contactPitch =
  "Need a software engineer, IT support, or an ERP connected to something? I'd like to hear about it."

export const offClock = {
  text: 'Outside work, I love horse riding. I also show up at hackathons when I can.',
  horseCaption: 'Horse riding: my favourite way to log off.',
  hackathonCaption: 'Wema Bank Hackaholics 7.0.',
}

export const contact = {
  email: 'ghycinth10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/god-swill-hycinth-66387523b/',
  github: 'https://github.com/godswill9',
  whatsapp: '+234 812 574 6595',
  whatsappUrl: 'https://wa.me/2348125746595',
}

export const hero = {
  name: "Hycinth God'swill",
  headline: 'Software Engineer · Fullstack & ERP Integration',
  sub: "I build the systems that connect businesses' ERPs to banks, tax authorities and the tools they run on, and automate the work in between.",
  badges: ['Sage X3 Certified Developer', '4+ years shipping production systems', 'Based in Lagos, Nigeria'],
}

export const about = [
  "I'm a software engineer in Lagos, building integrations and custom software on enterprise ERP platforms — Sage X3, ERPNext/Frappe, Sage 200 Evolution and others.",
  'My work sits where business systems meet the outside world: e-invoicing compliance, payment integrations, multi-tenant SaaS and AI-powered automation.',
  'I care about systems that are reliable in production, not just in demos.',
]

export const experience = [
  {
    role: 'Business Solution Developer',
    org: 'Domain Plus International Limited',
    place: 'Lagos',
    period: 'Aug 2025 – Present',
    points: [
      'Work in a development team delivering ERP customisations, integrations and middleware for enterprise clients.',
      "Built e-invoicing integrations connecting Sage X3 and ERPNext to Nigeria's national e-invoicing system (NRS).",
      'Delivered a white-labeled ERP/CRM/HRM suite for a national telecom operator.',
      "Built secure payment integration middleware that posts customer payments into an enterprise client's Oracle Fusion system.",
    ],
  },
  {
    role: 'Freelance Fullstack Developer & AI Automation',
    org: 'Self-employed / Upwork',
    logo: siUpwork,
    place: 'Remote',
    period: '2024 – Present',
    points: ['Web apps, Shopify builds, backend APIs and AI automation for clients in Nigeria and Europe.'],
  },
  {
    role: 'Full Stack Developer',
    org: 'Asoro Automotive',
    logoImg: '/logos/asoro.png',
    period: 'Jan 2024 – Jul 2026',
    points: [
      'Joined as an intern in March 2023.',
      "Handled general fullstack development tasks across the company's applications.",
    ],
  },
]

export type Project = {
  title: string
  kicker: string
  description: string
  tags: string[]
  live?: string
  github?: string
  /** brand mark shown on the card, or an image in public/ */
  brand?: Brand
  logo?: string
}

export const projects: Project[] = [
  {
    title: 'White-label ERP, CRM & HRM Suite',
    kicker: 'Multi-tenant SaaS · Telecom',
    brand: siErpnext,
    description:
      'White-labeled ERPNext suite for a national telecom operator. Customised and rebranded ERPNext into three products, deployed multi-tenant, and built a Node.js provisioning service that handles customer payments, subscriptions and automated creation/management of multiple tenant sites. Includes a bidirectional ERP sync service with idempotency (SHA-256) and exponential-backoff retries.',
    tags: ['ERPNext', 'Frappe', 'Python', 'Node.js', 'MySQL', 'Nginx', 'Multi-tenant SaaS'],
  },
  {
    title: 'PayTraka — E-invoicing Compliance SaaS',
    kicker: 'Lead developer & co-creator',
    description:
      'Platform that lets Nigerian businesses issue invoices, receipts and credit/debit notes and submit them directly to NRS. IRN generation, payload mapping from ERPs, FIRS/NRS response handling, multi-company and branch support, KYC onboarding, Paystack subscriptions, Cloudflare R2 uploads and audit logging.',
    tags: ['Node.js', 'Express', 'MySQL', 'React', 'TypeScript', 'ERPNext API', 'Paystack'],
    live: 'https://paytraka.com',
    logo: '/logos/paytraka.png',
  },
  {
    title: 'Sage X3 E-invoicing Integration',
    kicker: 'Compliance · Production ERP',
    brand: siSage,
    description:
      "Integrated a client's production Sage X3 with NRS e-invoicing: custom fields for IRN/QR data, SOAP web-service pools for the integration, and invoice/credit/debit note print templates in Crystal Reports.",
    tags: ['Sage X3', 'SOAP', 'Crystal Reports', '4GL'],
  },
  {
    title: 'Sage 200 Evolution → NRS Integration + Tracking Portal',
    kicker: 'Integration service · Dashboard',
    brand: siSage,
    description:
      'Service that pulls invoices from Sage 200 Evolution, submits them to NRS, and a web portal to track every submission and its status.',
    tags: ['Sage 200 Evolution', 'Node.js', 'REST APIs', 'Dashboard'],
  },
  {
    title: 'Secure Payment Integration Middleware',
    kicker: 'Enterprise client · Oracle Fusion',
    brand: oracle,
    description:
      "Middleware that automates incoming customer payments into an enterprise client's Oracle Fusion finance system, with a monitoring dashboard.",
    tags: ['Oracle Fusion', 'Node.js', 'Express', 'MySQL', 'React'],
  },
]

// "B2B E-commerce Platform" left out until it has a one-line description.
export const otherWork = [
  {
    title: 'einfach-etiketten.de',
    description:
      'Shopify store for a German custom-label print company: product setup, ordering configuration and a custom price calculator.',
    url: 'https://einfach-etiketten.de',
  },
]

type Skill = { name: string; icon?: Brand }

export const skills: { group: string; items: Skill[] }[] = [
  {
    group: 'Languages',
    items: [
      { name: 'Python', icon: siPython },
      { name: 'JavaScript', icon: siJavascript },
      { name: 'TypeScript', icon: siTypescript },
      { name: 'SQL', icon: siMysql },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'Express', icon: siExpress },
      { name: 'Django', icon: siDjango },
      { name: 'Frappe Framework', icon: siFrappe },
      { name: 'REST & SOAP APIs' },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'React', icon: siReact },
      { name: 'Next.js', icon: siNextdotjs },
      { name: 'Tailwind CSS', icon: siTailwindcss },
    ],
  },
  {
    group: 'ERP',
    items: [
      { name: 'Sage X3 (certified developer)', icon: siSage },
      { name: 'ERPNext', icon: siErpnext },
      { name: 'Sage 200 Evolution', icon: siSage },
      { name: 'Oracle Fusion (integrations)', icon: oracle },
    ],
  },
  {
    group: 'Data & infra',
    items: [
      { name: 'MySQL', icon: siMysql },
      { name: 'MongoDB', icon: siMongodb },
      { name: 'Nginx', icon: siNginx },
      { name: 'Linux', icon: siLinux },
      { name: 'Git', icon: siGit },
      { name: 'Cloudflare R2', icon: siCloudflare },
    ],
  },
  {
    group: 'AI & automation',
    items: [
      { name: 'LLM APIs (Groq, Ollama)', icon: siOllama },
      { name: 'Claude', icon: siClaude },
      { name: 'Workflow automation' },
    ],
  },
]

export const credentials = [
  { title: 'Sage X3 Certified Developer', detail: 'Sage University · passed the developer assessment with 87%, October 2026', kind: 'cert' as const },
  { title: 'B.Agric (Soil Science), Second Class Upper', detail: 'University of Benin', kind: 'edu' as const },
]
