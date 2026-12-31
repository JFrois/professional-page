import { useEffect, useState } from 'react'
import { useTheme } from './hooks/useTheme.js'
import { LanguageProvider } from './context/LanguageContext.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Projetos from './components/Projetos.jsx'
import Trajetoria from './components/Trajetoria.jsx'
import Skills from './components/Skills.jsx'
import About from './components/About.jsx'
import Contato from './components/Contato.jsx'
import Footer from './components/Footer.jsx'

function MainLayout() {
  const { setThemeMode, resolvedTheme } = useTheme()
  const [activeSection, setActiveSection] = useState('hero')
  const [isAtEnd, setIsAtEnd] = useState(false)

  // The sections do not exist yet when the browser looks for the address's #section.
  // The web font changes text heights, so repeat once it loads if nobody has scrolled.
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1))
    if (!section) return
    section.scrollIntoView({ behavior: 'instant' })
    const position = window.scrollY
    document.fonts.ready.then(() => {
      if (window.scrollY === position) section.scrollIntoView({ behavior: 'instant' })
    })
  }, [])

  // The active section is the one crossing a thin band in the upper part of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting)
        if (current) setActiveSection(current.target.id)
      },
      { rootMargin: '-35% 0px -64% 0px' }
    )
    document
      .querySelectorAll('main > section')
      .forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // On tall screens the page ends before the contact section reaches that band
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsAtEnd(entry.isIntersecting),
      { threshold: 0.5 }
    )
    observer.observe(document.querySelector('.site-footer'))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar
        active={isAtEnd ? 'contato' : activeSection}
        theme={resolvedTheme}
        onThemeChange={setThemeMode}
      />
      <main>
        <Hero />
        <Projetos />
        <Trajetoria />
        <Skills />
        <About />
        <Contato />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <MainLayout />
    </LanguageProvider>
  )
}
