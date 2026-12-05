import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { contact } from '../data'
import { CVButton } from './ui'

const links = ['About', 'Experience', 'Projects', 'Skills', 'Contact']

function toggleTheme() {
  const dark = document.documentElement.classList.toggle('dark')
  try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* private mode */ }
}

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="font-display text-lg">Hycinth God'swill</a>

        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm md:flex">
            {links.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="muted transition hover:text-ink">{l}</a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light and dark theme"
              className="muted grid size-9 place-items-center rounded-md transition hover:text-ink"
            >
              {/* both icons rendered, CSS picks one: no hydration mismatch with the prerendered HTML */}
              <Moon className="size-4 dark:hidden" aria-hidden="true" />
              <Sun className="hidden size-4 dark:block" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-9 place-items-center rounded-md md:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line md:hidden">
          <ul className="divide-y divide-line px-5">
            {links.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-3.5 font-display text-2xl">{l}</a>
              </li>
            ))}
          </ul>
          <div className="muted flex items-center justify-between gap-4 border-t border-line px-5 py-4 text-sm">
            <CVButton className="link inline-flex items-center gap-1.5" />
            <a href={`mailto:${contact.email}`} className="link truncate">{contact.email}</a>
          </div>
        </div>
      )}
    </header>
  )
}
