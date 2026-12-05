import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Loader2, Mail, Send } from 'lucide-react'
import { siGithub, siWhatsapp } from 'simple-icons'
import { contact, contactPitch, photos } from '../data'
import { BrandIcon, LinkedInIcon, Section } from './ui'

const channels = [
  { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, icon: <Mail className="size-4" aria-hidden="true" /> },
  { label: 'LinkedIn', value: 'in/god-swill-hycinth', href: contact.linkedin, icon: <LinkedInIcon /> },
  { label: 'GitHub', value: 'github.com/godswill9', href: contact.github, icon: <BrandIcon icon={siGithub} className="size-4" /> },
  { label: 'WhatsApp', value: contact.whatsapp, href: contact.whatsappUrl, icon: <BrandIcon icon={siWhatsapp} className="size-4" /> },
]

type Status = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-[15px] outline-none transition placeholder:text-ink-2/60 focus:border-accent focus:ring-1 focus:ring-accent'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Could not send your message.')
      form.reset()
      setStatus('sent')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send your message.')
      setStatus('error')
    }
  }

  return (
    <Section id="contact" title="Contact">
      <div className="flex items-start gap-5">
        <img
          src={photos.portrait.src} alt="" width={80} height={80}
          loading="lazy" className="size-16 shrink-0 rounded-full object-cover object-[50%_25%] sm:size-20"
        />
        <div>
          <p className="font-display text-2xl leading-snug text-balance sm:text-3xl">
            {contactPitch}
          </p>
          <a href={`mailto:${contact.email}`} className="link mt-3 inline-block text-lg">{contact.email}</a>
        </div>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <ul className="self-start divide-y divide-line border-y border-line">
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="group flex items-center gap-3 py-3"
              >
                <span className="muted">{c.icon}</span>
                <span className="muted w-20 shrink-0 text-sm">{c.label}</span>
                <span className="min-w-0 flex-1 truncate group-hover:text-accent">{c.value}</span>
                <ArrowUpRight className="muted size-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <form onSubmit={onSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Name
              <input name="name" required maxLength={100} autoComplete="name" className={field} />
            </label>
            <label className="block text-sm font-medium">
              Email
              <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Message
            <textarea name="message" required minLength={10} maxLength={5000} rows={6} className={`${field} resize-y`} />
          </label>
          {/* honeypot: hidden from people, bots fill it */}
          <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={status === 'sending'} className="btn disabled:opacity-60">
              {status === 'sending' ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === 'sent' && <span className="text-accent">Thanks, your message has been sent.</span>}
              {status === 'error' && (
                <span className="text-red-700 dark:text-red-400">
                  {error} Email me at{' '}
                  <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>.
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </Section>
  )
}
