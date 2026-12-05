import type { ReactNode } from 'react'
import { Download } from 'lucide-react'
import { CV_PATH, type Brand } from '../data'

// title sits in a left column on wide screens, content on the right
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[10rem_1fr] md:gap-12">
        <h2 id={`${id}-title`} className="font-display text-2xl md:sticky md:top-24 md:self-start">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

export function BrandIcon({ icon, className = 'size-3.5', colored = false }: { icon: Brand; className?: string; colored?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`} fill={colored ? `#${icon.hex}` : 'currentColor'}>
      <path d={icon.path} />
    </svg>
  )
}

// simple-icons no longer ships the LinkedIn mark
export function LinkedInIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

// white tile so every logo (dark wordmarks included) reads the same in both themes
export function LogoTile({ brand, src, alt }: { brand?: Brand; src?: string; alt: string }) {
  return (
    <span className="grid h-9 min-w-9 shrink-0 place-items-center rounded-md border border-line bg-white px-2">
      {src ? <img src={src} alt={alt} className="h-4.5 w-auto" /> : brand && <BrandIcon icon={brand} colored className="size-6" />}
    </span>
  )
}

export function Photo({ src, alt, w, h, eager = false, className = '' }: { src: string; alt: string; w: number; h: number; eager?: boolean; className?: string }) {
  return (
    <img
      src={src} alt={alt} width={w} height={h}
      loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async"
      className={`w-full rounded-sm object-cover ${className}`}
    />
  )
}

export function CVButton({ className = 'btn', label = 'Download CV' }: { className?: string; label?: string }) {
  return (
    <a href={CV_PATH} download="Hycinth-Godswill-CV.pdf" className={className}>
      <Download className="size-4" aria-hidden="true" />
      {label}
    </a>
  )
}
