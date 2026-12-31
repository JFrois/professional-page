import portrait from '../assets/perfillinkedin.jpeg'
import { useLanguage } from '../hooks/useLanguage.js'

export default function Hero() {
  const { t, activeCv } = useLanguage()

  return (
    <section id="hero" className="container hero" aria-label={t('hero.label')}>
      <div className="hero__text">
        <h1>{t('hero.title')}</h1>
        <p className="hero__intro">
          {t('hero.introStart')}
          <strong>{t('hero.introTools')}</strong>
          {t('hero.introEnd')}
        </p>
        <div className="hero__actions">
          <a className="button button--primary" href="#projetos">
            {t('hero.viewProjects')}
          </a>
          <a className="button" href={activeCv.url} download={activeCv.filename}>
            {t('hero.downloadCv')}
          </a>
        </div>
      </div>
      <img
        className="hero__photo"
        src={portrait}
        alt={t('hero.photoAlt')}
        width="612"
        height="612"
      />
    </section>
  )
}
