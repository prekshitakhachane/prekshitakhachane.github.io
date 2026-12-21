import React, { useEffect } from 'react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <>
      <div className="modal-backdrop fade show" onClick={onClose} />
      <div
        className="modal fade show d-block"
        id="projectModal"
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pmTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="pmTitle">
                {project.title}
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={onClose}
              />
            </div>

            <div className="modal-body" id="pmBody">
              <p style={{ fontSize: '1.02rem' }}>{project.description}</p>

              {project.technologies?.length > 0 && (
                <>
                  <div className="pm-section-title">Technologies</div>
                  <div>
                    {project.technologies.map((tech) => (
                      <span className="badge-tech" key={tech.name || tech}>
                        {tech.icon && <i className={tech.icon} aria-hidden="true" />}
                        <span>{tech.name || tech}</span>
                      </span>
                    ))}
                  </div>
                </>
              )}

              {project.contributions?.length > 0 && (
                <>
                  <div className="pm-section-title">Key Contributions</div>
                  <ul className="pm-list">
                    {project.contributions.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </>
              )}

              <div className="pm-section-title">Project Links</div>
              {project.githubUrl || project.demoUrl ? (
                <div className="d-flex flex-wrap gap-2">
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
                      className="btn btn-accent btn-sm-custom"
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-box-arrow-up-right" aria-hidden="true" /> Live Demo
                    </a>
                  )}
                </div>
              ) : (
                <span className="pm-link-disabled">
                  <i className="bi bi-clock-history" aria-hidden="true" /> Repository and live demo
                  links — coming soon.
                </span>
              )}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-ghost btn-sm-custom"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
