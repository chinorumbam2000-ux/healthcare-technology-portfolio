import type { ProjectCardContent } from '../home/home';
import { pageHref } from '../site';
import ExternalLink from './ExternalLink';

/**
 * A featured project on the homepage: its screenshot, what it is and what it
 * demonstrates, and exactly two actions (the live application and the
 * source). The title links to the project's own page; the screenshot repeats
 * that link for pointer users only.
 */
export default function ProjectCard({ project, image }: { project: ProjectCardContent; image: { src: string; width: number; height: number } }) {
  const href = pageHref('home', project.page);
  const titleId = `card-${project.page}-title`;
  return (
    <article className="project-card" aria-labelledby={titleId}>
      <a href={href} className="project-card__media" tabIndex={-1} aria-hidden="true">
        <img src={image.src} width={image.width} height={image.height} alt="" decoding="async" />
      </a>
      <div className="project-card__body">
        <p className="eyebrow">{project.label}</p>
        <h3 id={titleId} className="project-card__title">
          <a href={href} className="project-card__link">
            {project.title}
            <svg className="project-card__arrow" viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false">
              <path d="M3 8h9.5M8.5 4 12.5 8l-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </h3>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__meta">{project.meta}</p>
        <p className="project-card__text">{project.description}</p>
        <h4 className="project-card__subhead">{project.tagsHeading}</h4>
        <ul role="list" className="project-card__tags">
          {project.tags.map((tag) => (
            <li key={tag} className="project-card__tag">
              {tag}
            </li>
          ))}
        </ul>
        <div className="try-it__actions project-card__actions">
          <ExternalLink href={project.primary.href} className="button button--primary">
            {project.primary.label}
          </ExternalLink>
          <ExternalLink href={project.secondary.href} className="button button--secondary">
            {project.secondary.label}
          </ExternalLink>
        </div>
      </div>
    </article>
  );
}
