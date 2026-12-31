import { useEffect, useState } from 'react'
import profile from '../data/profile.json'
import { useLanguage } from '../hooks/useLanguage.js'

const NAV_ITEMS = [
  { id: 'projetos', key: 'nav.projects' },
  { id: 'trajetoria', key: 'nav.experience' },
  { id: 'skills', key: 'nav.skills' },
  { id: 'sobre', key: 'nav.about' },
  { id: 'contato', key: 'nav.contact' },
]

export default function Navbar({ active, theme, onThemeChange }) {
  const { lang, setLang, t } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isDark = theme === 'dark'

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className="site-header">
      <div className="container site-header__bar">
        <a className="brand" href="#hero">
          {profile.shortName}
        </a>

        <nav
          id="site-nav"
          className={isMenuOpen ? 'site-nav is-open' : 'site-nav'}
          aria-label={t('nav.label')}
        >
          {NAV_ITEMS.map(({ id, key }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              onClick={() => setIsMenuOpen(false)}
            >
              {t(key)}
            </a>
          ))}
        </nav>

        <div className="site-header__tools">
          <div className="lang-switch" role="group" aria-label={t('nav.language')}>
            <button
              type="button"
              lang="pt-BR"
              aria-label="Português"
              aria-pressed={lang === 'pt-BR'}
              onClick={() => setLang('pt-BR')}
            >
              PT
            </button>
            <button
              type="button"
              lang="en"
              aria-label="English"
              aria-pressed={lang === 'en-US'}
              onClick={() => setLang('en-US')}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="icon-button"
            aria-label={t(isDark ? 'nav.useLightTheme' : 'nav.useDarkTheme')}
            onClick={() => onThemeChange(isDark ? 'light' : 'dark')}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
              <circle
                cx="10"
                cy="10"
                r="7.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor" />
            </svg>
          </button>

          <button
            type="button"
            className="icon-button menu-button"
            aria-expanded={isMenuOpen}
            aria-controls="site-nav"
            aria-label={t(isMenuOpen ? 'nav.closeMenu' : 'nav.openMenu')}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d={isMenuOpen ? 'M4 4l14 14M18 4L4 18' : 'M2 6h18M2 11h18M2 16h18'} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
