import { useEffect, useState } from 'react'
import profile from '../data/profile.json'
import { useLanguage } from '../hooks/useLanguage.js'

const COPY_LABELS = {
  idle: 'contact.copy',
  copied: 'contact.copied',
  failed: 'contact.copyFailed',
}

export default function Contato() {
  const { t } = useLanguage()
  const [copyStatus, setCopyStatus] = useState('idle')

  useEffect(() => {
    if (copyStatus === 'idle') return
    const timer = setTimeout(() => setCopyStatus('idle'), 4000)
    return () => clearTimeout(timer)
  }, [copyStatus])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
  }

  return (
    <section id="contato" className="contact">
      {/* Keeps old #contact links working */}
      <span id="contact" className="anchor" aria-hidden="true" />

      <div className="contact__inner">
        <div className="contact__main">
          <h2>{t('contact.title')}</h2>
          <a className="contact__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <button type="button" className="button button--inverse" onClick={copyEmail}>
            <span aria-live="polite">{t(COPY_LABELS[copyStatus])}</span>
          </button>
        </div>

        <nav className="contact__links" aria-label={t('contact.links')}>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.links.cvPt} download>
            {t('contact.cvPt')}
          </a>
          <a href={profile.links.cvEn} download>
            {t('contact.cvEn')}
          </a>
        </nav>
      </div>
    </section>
  )
}
