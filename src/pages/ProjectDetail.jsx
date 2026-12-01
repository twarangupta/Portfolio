import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import ProjectLinks from '../components/ProjectLinks';
import NotFound from './NotFound';
import './Projects.css';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="page-wrapper project-detail-page">
      <article className="container project-detail">
        <Link to="/projects" className="project-back">← All projects</Link>

        <header className="page-header project-detail-header animate-fade-up">
          <span className="page-label">// {project.tagline}</span>
          <h1 className="page-title">{project.title}</h1>
          <p className="page-desc">{project.description}</p>
          <ProjectLinks project={project} />
        </header>

        <section className="project-detail-section animate-fade-up" style={{ animationDelay: '100ms' }}>
          <h2 className="section-subtitle">Highlights</h2>
          <ul className="project-highlights">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>

        <section className="project-detail-section animate-fade-up" style={{ animationDelay: '160ms' }}>
          <h2 className="section-subtitle">Tech Stack</h2>
          <div className="project-stack">
            {project.stack.map((tech) => (
              <span key={tech} className="tag">{tech}</span>
            ))}
          </div>
        </section>

        <nav className="project-next" aria-label="Next project">
          <span className="project-next-label">Next project</span>
          <Link to={`/projects/${next.slug}`} className="project-next-link">
            {next.title} →
          </Link>
        </nav>
      </article>
    </div>
  );
}
