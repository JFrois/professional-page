import projects from '../data/projects.json'
import ProjectCard from './ProjectCard.jsx'
import { useLanguage } from '../hooks/useLanguage.js'

export default function Projetos() {
  const { t } = useLanguage()

  return (
    <section id="projetos" className="container section">
      {/* Keeps old #projects links working */}
      <span id="projects" className="anchor" aria-hidden="true" />

      <div className="section__head">
        <h2>{t('projects.title')}</h2>
        <p className="muted">{t('projects.legend')}</p>
      </div>

      <div className="rows">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} defaultOpen={index === 0} />
        ))}
      </div>
    </section>
  )
}
