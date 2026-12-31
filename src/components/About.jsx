import profile from '../data/profile.json'
import { useLanguage } from '../hooks/useLanguage.js'

function FactList({ title, items }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map(({ name, detail }) => (
          <li key={name}>
            <strong>{name}</strong>
            <span className="muted">{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function About() {
  const { t, localize } = useLanguage()

  return (
    <section id="sobre" className="container section">
      {/* Keeps old #about links working */}
      <span id="about" className="anchor" aria-hidden="true" />

      <div className="about__story">
        <h2>{t('about.title')}</h2>
        <div>
          <p>{t('about.story')}</p>
          <p className="muted">{t('about.vision')}</p>
        </div>
      </div>

      <div className="about__facts">
        <FactList
          title={t('about.education')}
          items={profile.education.map((item) => ({
            name: `${localize(item.course)}, ${item.institution}`,
            detail: `${localize(item.degree)}, ${localize(item.completion)}`,
          }))}
        />
        <FactList
          title={t('about.certifications')}
          items={profile.certifications.map((item) => ({
            name: localize(item.name),
            detail: item.issuer,
          }))}
        />
        <FactList
          title={t('about.languages')}
          items={profile.languages.map((item) => ({
            name: localize(item.name),
            detail: localize(item.level),
          }))}
        />
      </div>
    </section>
  )
}
