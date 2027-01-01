import { useMemo, useState } from 'react';
import { allProjects, siteInfo } from '../data/portfolioData';
import ProjectModal from '../components/ProjectModal';
import RiseHeading from '../components/RiseHeading';
import { IconGitHub } from '../components/Icons';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(
    () => ['All', ...new Set(allProjects.map((p) => p.category).filter(Boolean))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const qMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.description || p.summary || '').toLowerCase().includes(q) ||
        (p.tech_stack || '').toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [activeCategory, query]);

  return (
    <>
      <section className="ink" data-ground="dark" style={{ paddingTop: '130px', paddingBottom: '80px' }}>
        <div className="wrap">
          <RiseHeading as="h1" text="All projects" />
          <p style={{ color: '#f4d2d2', maxWidth: '38em', marginTop: '18px' }}>
            Real repositories from GitHub showcasing backend engineering, RESTful APIs, full-stack Laravel + React builds, and AI experiments.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
              marginTop: '42px',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={activeCategory === cat ? 'pill small' : 'pill small line'}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search projects"
              style={{
                width: 'min(100%, 300px)',
                padding: '12px 18px',
                borderRadius: '99px',
                border: '1.5px solid rgba(255,255,255,0.28)',
                background: '#6e0c0c',
                color: '#ffffff',
                font: '400 15px/1.2 Poppins, sans-serif',
              }}
            />
          </div>
        </div>
      </section>

      <section className="studio flat lap" data-ground="light" style={{ padding: 'clamp(64px, 10vh, 110px) 0' }}>
        <div className="wrap">
          {filtered.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 360px), 1fr))',
                gap: 'clamp(22px, 3vw, 36px)',
              }}
            >
              {filtered.map((proj) => (
                <article
                  key={proj.id}
                  className="tilt-card"
                  style={{ display: 'flex', flexDirection: 'column', transform: 'none' }}
                  data-cur="Open case study"
                  onClick={() => setSelectedProject(proj)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(proj);
                    }
                  }}
                >
                  <img src={proj.image} alt={proj.title} loading="lazy" />
                  <div style={{ padding: '20px 22px', background: '#8f1111', color: '#ffffff', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ color: '#facc15', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {proj.category}
                    </span>
                    <h2 style={{ fontSize: '24px', lineHeight: 1.15 }}>{proj.title}</h2>
                    <p style={{ fontSize: '14.5px', color: '#f4d2d2', flex: 1 }}>
                      {proj.summary || proj.description}
                    </p>
                    <small style={{ color: '#fde68a', fontSize: '13px', marginTop: '6px' }}>{proj.tech_stack}</small>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '70px 20px' }}>
              <h2>No matching projects</h2>
              <p style={{ color: '#5c4343', margin: '12px 0 24px' }}>Try another category or clear your search query.</p>
              <button
                type="button"
                className="pill dark"
                onClick={() => {
                  setActiveCategory('All');
                  setQuery('');
                }}
              >
                Reset filters
              </button>
            </div>
          )}

          <div style={{ marginTop: '64px', textAlign: 'center' }}>
            <a href={siteInfo.githubRepos} target="_blank" rel="noopener noreferrer" className="pill dark">
              <IconGitHub />
              Explore all repos on GitHub
            </a>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
