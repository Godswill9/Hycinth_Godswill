import { Nav } from './components/Nav'
import { About, Credentials, Experience, Hero, Projects, Skills } from './components/Sections'
import { Contact } from './components/Contact'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Credentials />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="muted mx-auto flex max-w-5xl flex-col justify-between gap-2 px-5 py-8 text-sm sm:flex-row sm:px-8">
          <p>© 2026 Hycinth God'swill · Lagos</p>
          <a href="#top" className="link">Back to top</a>
        </div>
      </footer>
    </>
  )
}
