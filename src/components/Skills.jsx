import skills from '../data/skills.json'
import { useLanguage } from '../hooks/useLanguage.js'

export default function Skills() {
  const { t, localize } = useLanguage()

  return (
    <section id="skills" className="container section">
      <div className="section__head">
        <h2>{t('skills.title')}</h2>
      </div>

      <div className="rows">
        {skills.map((category) => (
          <div key={category.id} className="row skill-group">
            <h3>{localize(category.name)}</h3>
            <ul>
              {category.items.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  {item.context && (
                    <span className="muted">
                      {' '}
                      {localize(item.context).replaceAll(' / ', ', ')}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
