import PlusIcon from './PlusIcon.jsx'
import TimeBars from './TimeBars.jsx'
import { useLanguage } from '../hooks/useLanguage.js'

export default function ProjectCard({ project, defaultOpen = false }) {
  const { t, localize } = useLanguage()

  return (
    <details className="row project" open={defaultOpen}>
      <summary>
        <PlusIcon />
        <div className="project__name">
          <h3>{localize(project.name)}</h3>
          <p>
            <strong>{project.company}</strong> {localize(project.subtitle)}
          </p>
        </div>
        <TimeBars time={project.time} />
      </summary>

      <div className="project__details">
        <div>
          <p>{localize(project.description)}</p>
          <p className="tech-list">{project.tech.map(localize).join(', ')}</p>
          {project.repoUrl ? (
            <a
              className="text-link"
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('projects.viewCode')}
            </a>
          ) : (
            <p className="muted">{t('projects.internal')}</p>
          )}
        </div>
        <ul>
          {localize(project.highlights).map((highlight, index) => (
            <li key={index}>{localize(highlight)}</li>
          ))}
        </ul>
      </div>
    </details>
  )
}
