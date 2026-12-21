import React from 'react';
import SectionHeader from './SectionHeader';
import { resolveAssetPath } from '../utils/urlHelpers';

export default function Projects({ projects, onSelectProject }) {
  if (!projects || !projects.items?.length) return null;

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeader
          eyebrow={projects.eyebrow}
          eyebrowIcon="bi-folder2-open"
          heading={projects.heading}
          headingHighlight={projects.headingHighlight}
          subtitle={projects.subtitle}
        />

        <div className="row g-3 g-md-4">
          {projects.items.map((project, idx) => {
            const thumbSrc = resolveAssetPath(project.image);
            return (
              <div className="col-12 col-md-6 reveal" key={project.id || project.title || idx}>
                <article className="card-soft project-card">
                  {thumbSrc && (
                    <img
                      className="pc-thumb"
                      src={thumbSrc}
                      alt={project.title}
                      loading="lazy"
                    />
                  )}
                  <div className="pc-top">
                    <div className="pc-icon">
                      <i className={`bi ${project.icon || 'bi-folder2-open'}`} aria-hidden="true" />
                    </div>
                    <h4>{project.title}</h4>
                  </div>

                  <p className="pc-desc">{project.description}</p>

                  {project.technologies?.length > 0 && (
                    <div className="pc-badges">
                      {project.technologies.map((tech) => (
                        <span className="badge-tech" key={tech.name || tech}>
                          {tech.icon && <i className={tech.icon} aria-hidden="true" />}
                          <span>{tech.name || tech}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pc-actions">
                    <button
                      className="btn btn-accent btn-sm-custom"
                      type="button"
                      onClick={() => onSelectProject(project)}
                    >
                      <i className="bi bi-eye" aria-hidden="true" /> View Details
                    </button>
                    {project.githubUrl && (
                      <a
                        className="btn btn-ghost btn-sm-custom"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bi bi-github" aria-hidden="true" /> GitHub
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        className="btn btn-outline-accent btn-sm-custom"
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bi bi-box-arrow-up-right" aria-hidden="true" /> Live Demo
                      </a>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
