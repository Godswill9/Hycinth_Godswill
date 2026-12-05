import { ArrowUpRight } from 'lucide-react'
import { siGithub, siSage } from 'simple-icons'
import { about, credentials, experience, hero, offClock, otherWork, photos, projects, skills } from '../data'
import { BrandIcon, CVButton, LogoTile, Photo, Section } from './ui'

export function Hero() {
  return (
    <div id="top" className="mx-auto grid max-w-5xl gap-10 px-5 pt-12 pb-16 sm:px-8 sm:pt-20 sm:pb-24 md:grid-cols-[1fr_17rem] md:items-end md:gap-14">
      <div>
        <p className="muted text-sm">{hero.headline}</p>
        <h1 className="mt-3 font-display text-5xl leading-[1.02] tracking-tight text-balance sm:text-7xl">{hero.name}</h1>
        <p className="muted mt-6 max-w-xl text-lg leading-relaxed text-pretty sm:text-xl">{hero.sub}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#projects" className="btn">See my work</a>
          <CVButton className="link inline-flex items-center gap-1.5 text-sm" />
        </div>
        <ul className="muted mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li className="flex items-center gap-1.5">
            <BrandIcon icon={siSage} colored className="size-6" />
            <a href="#credentials" className="link">{hero.badges[0]}</a>
          </li>
          {hero.badges.slice(1).map((b) => <li key={b}>{b}</li>)}
        </ul>
      </div>
      <Photo {...photos.hero} eager className="aspect-[4/5]" />
    </div>
  )
}

const focus = [
  { title: 'E-invoicing compliance', text: 'Sage X3, ERPNext and Sage 200 Evolution connected to NRS.' },
  { title: 'Payment integrations', text: 'Customer payments posted straight into finance systems like Oracle Fusion; subscription billing.' },
  { title: 'SaaS & AI automation', text: 'Tenant provisioning, ERP sync services and LLM-powered workflows.' },
]

export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
        {about.map((p, i) => (
          <p key={i} className={i === 0 ? 'font-display text-2xl leading-snug' : 'muted'}>{p}</p>
        ))}
      </div>

      <dl className="mt-12 grid gap-x-10 gap-y-6 border-t border-line pt-8 sm:grid-cols-3">
        {focus.map((f) => (
          <div key={f.title}>
            <dt className="font-medium">{f.title}</dt>
            <dd className="muted mt-1 text-[15px] leading-relaxed">{f.text}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-16">
        <h3 className="font-display text-xl">Off the clock</h3>
        <p className="muted mt-2 max-w-xl">{offClock.text}</p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6">
          <figure>
            <Photo {...photos.horse} className="aspect-[3/4]" />
            <figcaption className="muted mt-2 text-sm">{offClock.horseCaption}</figcaption>
          </figure>
          {/* staggered on purpose: two photos, not a grid of cards */}
          <figure className="mt-10 sm:mt-16">
            <Photo {...photos.hackathon} className="aspect-[3/4]" />
            <figcaption className="muted mt-2 text-sm">{offClock.hackathonCaption}</figcaption>
          </figure>
        </div>
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-12">
        {experience.map((job) => (
          <li key={job.role} className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-8">
            <p className="muted text-sm tabular-nums sm:pt-1">{job.period}</p>
            <div>
              <h3 className="text-lg font-medium">{job.role}</h3>
              <p className="muted mt-0.5 flex items-center gap-1.5 text-[15px]">
                {job.logo && <BrandIcon icon={job.logo} colored className="size-4" />}
                {job.logoImg && <img src={job.logoImg} alt="" width={16} height={16} className="size-4 rounded-sm" />}
                {job.org}{job.place && ` · ${job.place}`}
              </p>
              <ul className="mt-4 space-y-2">
                {job.points.map((p) => (
                  <li key={p} className="muted relative pl-5 leading-relaxed before:absolute before:left-0 before:content-['–']">{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Projects() {
  return (
    <Section id="projects" title="Selected work">
      <ol className="divide-y divide-line">
        {projects.map((p) => (
          <li key={p.title} className="py-10 first:pt-0">
            <div className="flex items-center gap-3">
              <LogoTile brand={p.brand} src={p.logo} alt="" />
              <p className="muted text-sm">{p.kicker}</p>
            </div>
            <h3 className="mt-4 font-display text-2xl leading-tight">{p.title}</h3>
            <p className="muted mt-3 max-w-2xl leading-relaxed">{p.description}</p>
            <p className="muted mt-4 text-sm">
              <span className="sr-only">Built with: </span>
              {p.tags.join(' · ')}
            </p>
            {(p.live || p.github) && (
              <p className="mt-4 flex gap-6 text-sm">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                    {new URL(p.live).host} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
                    <BrandIcon icon={siGithub} /> Source<span className="sr-only">: {p.title}</span>
                  </a>
                )}
              </p>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-8 border-t border-line pt-10">
        <h3 className="font-display text-xl">Other work</h3>
        <ul className="mt-4 divide-y divide-line">
          {otherWork.map((w) => (
            <li key={w.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
              <span className="inline-flex shrink-0 items-center gap-2 font-medium sm:w-56">
                {w.url ? (
                  <a href={w.url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                    {w.title} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  w.title
                )}
              </span>
              <span className="muted text-[15px]">{w.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((g) => (
          <div key={g.group} className="grid gap-2 py-4 sm:grid-cols-[9rem_1fr] sm:gap-8">
            <dt className="muted text-sm sm:pt-0.5">{g.group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {g.items.map((s) => (
                  <li key={s.name} className="inline-flex items-center gap-1.5">
                    {s.icon && <BrandIcon icon={s.icon} className="size-4 text-ink-2" />}
                    {s.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function Credentials() {
  return (
    <Section id="credentials" title="Credentials">
      {credentials.map((c) =>
        c.kind === 'cert' ? (
          <figure key={c.title} className="grid items-center gap-6 sm:grid-cols-[18rem_1fr]">
            <div className="overflow-hidden rounded-sm border border-line bg-white shadow-[0_14px_32px_-22px_rgb(0_0_0/0.45)]">
              <Photo {...photos.certificate} className="rounded-none" />
            </div>
            <figcaption>
              <BrandIcon icon={siSage} colored className="size-8" />
              <p className="mt-1 font-medium">{c.title}</p>
              <p className="muted mt-1 text-sm">{c.detail}</p>
            </figcaption>
          </figure>
        ) : (
          <div key={c.title} className="mt-12 border-t border-line pt-8">
            <p className="muted text-sm">Education</p>
            <p className="mt-1">{c.title} · {c.detail}</p>
            <div className="mt-6 grid max-w-xl grid-cols-2 gap-4 sm:gap-6">
              <Photo {...photos.graduationSeated} className="aspect-[4/5]" />
              <Photo {...photos.graduationStanding} className="aspect-[4/5]" />
            </div>
          </div>
        ),
      )}
    </Section>
  )
}
