import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import ProjectLinks from '../components/ProjectLinks';
import './Projects.css';

const MAX_CARD_TAGS = 4;

function ProjectCard({ project, index }) {
  const extraTags = project.stack.length - MAX_CARD_TAGS;
  return (
    <article
      className="project-card"
      style={{ animationDelay: `${index * 60}ms` }}
      id={`project-card-${project.slug}`}
    >
      <h3 className="project-title">
        <Link to={`/projects/${project.slug}`}>{project.title}</Link>
      </h3>
      <p className="project-summary">{project.summary}</p>

      <div className="project-stack">
        {project.stack.slice(0, MAX_CARD_TAGS).map((tech) => (
          <span key={tech} className="tag">{tech}</span>
        ))}
        {extraTags > 0 && <span className="tag">+{extraTags}</span>}
      </div>

      <div className="project-card-footer">
        <span className="project-details-hint" aria-hidden="true">Details →</span>
        <ProjectLinks project={project} small />
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <div className="page-wrapper projects-page">
      <div className="container">
        <div className="page-header animate-fade-up">
          <span className="page-label">// Portfolio</span>
          <h1 className="page-title">Things I've Built</h1>
          <p className="page-desc">
            Backend systems, data pipelines and AI tools, most of them live.
            Open any project for the full write-up.
          </p>
        </div>

        <h2 className="section-subtitle animate-fade-up">Featured</h2>
        <div className="projects-featured animate-fade-up" style={{ animationDelay: '100ms' }}>
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        {others.length > 0 && (
          <>
            <h2 className="section-subtitle animate-fade-up" style={{ animationDelay: '200ms' }}>
              More Projects
            </h2>
            <div className="projects-grid animate-fade-up" style={{ animationDelay: '260ms' }}>
              {others.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
