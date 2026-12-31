import experiences from '../data/experiences.json'
import PlusIcon from './PlusIcon.jsx'
import { useLanguage } from '../hooks/useLanguage.js'

export default function Trajetoria() {
  const { t, localize } = useLanguage()

  return (
    <section id="trajetoria" className="container section">
      <div className="section__head">
        <h2>{t('experience.title')}</h2>
      </div>

      <ol className="phases">
        {t('experience.phases').map((phase) => (
          <li
            key={phase.id}
            className={`phase phase--${phase.id}`}
            style={{ flexGrow: phase.months }}
          >
            <strong>{phase.name}</strong>
            <span className="muted">{phase.years}</span>
          </li>
        ))}
      </ol>

      <div className="rows">
        {experiences.map((job) => (
          <details key={job.id} className="row job" open={job.current}>
            <summary>
              <PlusIcon />
              <div className="job__head">
                <div>
                  <h3>
                    {localize(job.companyLabel ?? job.company)}
                    {job.current && (
                      <>
                        {' '}
                        <span className="badge">{t('experience.current')}</span>
                      </>
                    )}
                  </h3>
                  <p>{localize(job.role)}</p>
                </div>
                <p className="muted">{localize(job.period)}</p>
              </div>
            </summary>

            <div className="job__details">
              <ul>
                {localize(job.bullets).map((bullet, index) => (
                  <li key={index}>{localize(bullet)}</li>
                ))}
              </ul>
              <p className="tech-list">{job.tech.map(localize).join(', ')}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
