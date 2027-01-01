import { useEffect } from 'react';
import { IconClose, IconGitHub } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const techList = (project.tech_stack || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      data-lenis-prevent
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-x" onClick={onClose} aria-label="Close project case study">
          <IconClose />
        </button>

        <span className="sheet-cat">{project.category || 'Project'}</span>
        <h2 id="project-modal-title" style={{ fontSize: 'clamp(30px, 4.2vw, 48px)', paddingRight: '58px' }}>
          {project.title}
        </h2>

        {project.image && <img src={project.image} alt={project.title} className="sheet-img" />}

        <p style={{ fontSize: '17px', lineHeight: 1.65, color: '#4a2e2e' }}>
          {project.description || project.summary}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <>
            <h3 className="sheet-h3">Key highlights</h3>
            <ul style={{ listStyle: 'disc', paddingLeft: '22px', display: 'grid', gap: '8px', color: '#4a2e2e' }}>
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        )}

        <h3 className="sheet-h3">Tech stack</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {techList.map((tech) => (
            <span
              key={tech}
              style={{
                padding: '8px 15px',
                borderRadius: '99px',
                background: '#fef08a',
                color: '#1c1010',
                fontSize: '14px',
                fontWeight: 600,
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="act" style={{ marginTop: '36px', paddingTop: '24px', borderTop: '1px solid rgba(19,18,17,0.16)' }}>
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="pill dark">
              <IconGitHub />
              View on GitHub
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="pill">
              Live Demo
            </a>
          )}
          <button type="button" onClick={onClose} className="pill line">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
