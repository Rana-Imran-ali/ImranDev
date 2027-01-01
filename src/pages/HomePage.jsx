import { useEffect, useMemo, useRef, useState } from 'react';
import {
  aboutFacts,
  moreProjects,
  roles,
  services,
  siteInfo,
  skillKeys,
  spotlightProject,
} from '../data/portfolioData';
import RiseHeading from '../components/RiseHeading';
import ProjectModal from '../components/ProjectModal';
import BookingSection from '../components/BookingSection';
import { IconCheck, IconCopy, IconGitHub, IconLinkedIn, IconMail, IconPhone } from '../components/Icons';

const manifestoWords =
  'I architect clean backend systems and scalable REST APIs with Laravel and PHP, then pair them with fast React interfaces built for real users.'.split(
    ' '
  );
const accentWords = new Set(['backend', 'REST', 'APIs', 'Laravel', 'PHP,', 'React', 'real']);

export default function HomePage() {
  const heroRef = useRef(null);
  const heroPinRef = useRef(null);
  const heroTextRef = useRef(null);
  const litRef = useRef(null);
  const spotCardRef = useRef(null);
  const badgeRef = useRef(null);

  const [litCount, setLitCount] = useState(0);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [activeSkillId, setActiveSkillId] = useState(skillKeys[0].id);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [bookingTopic, setBookingTopic] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [profileSrc, setProfileSrc] = useState(siteInfo.profileImage);

  const activeSkill = useMemo(
    () => skillKeys.find((k) => k.id === activeSkillId) || skillKeys[0],
    [activeSkillId]
  );
  const activeRole = roles[activeRoleIdx] || roles[0];
  const activeProject = moreProjects[activeProjectIdx] || moreProjects[0];
  const activeService = services[activeServiceIdx] || services[0];

  // Hero iris flood + word-by-word scroll-lit manifesto
  useEffect(() => {
    const onScroll = () => {
      const heroEl = heroRef.current;
      const pinEl = heroPinRef.current;
      const textEl = heroTextRef.current;
      if (heroEl && pinEl) {
        const rect = heroEl.getBoundingClientRect();
        const total = Math.max(1, heroEl.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / total));

        // Circular dark flood expands from 0% to 135%
        const flood = Math.max(0, (progress - 0.12) / 0.88);
        pinEl.style.setProperty('--r2', `${(flood * 135).toFixed(2)}%`);
        pinEl.style.setProperty('--m', flood > 0.05 ? '1' : '0');
        pinEl.style.setProperty('--ps', (1 + progress * 0.08).toFixed(3));
        pinEl.style.setProperty('--py', `${Math.round(progress * 28)}px`);

        if (textEl) {
          textEl.style.opacity = String(Math.max(0, 1 - progress * 2.4));
          textEl.style.transform = `translateY(${Math.round(progress * -34)}px)`;
        }
      }

      const litEl = litRef.current;
      if (litEl) {
        const r = litEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.72 + r.height * 0.35)));
        setLitCount(Math.round(p * manifestoWords.length));
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Subtle studio radial spotlight following cursor in Hero
  const handleHeroPointerMove = (e) => {
    const el = heroPinRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--gx', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--gy', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  // Spotlight project 3D tilt
  const handleSpotTilt = (e) => {
    const el = spotCardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
    el.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 10}deg`);
  };
  const resetSpotTilt = () => {
    const el = spotCardRef.current;
    if (!el) return;
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
  };

  // 3D ID Badge tilt
  const handleBadgeTilt = (e) => {
    const el = badgeRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--by', `${((e.clientX - r.left) / r.width - 0.5) * 18}deg`);
    el.style.setProperty('--bx', `${-((e.clientY - r.top) / r.height - 0.5) * 14}deg`);
  };
  const resetBadgeTilt = () => {
    const el = badgeRef.current;
    if (!el) return;
    el.style.removeProperty('--bx');
    el.style.removeProperty('--by');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored silently
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(siteInfo.phoneDisplay);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Fallback ignored silently
    }
  };

  const selectServiceAndBook = (topic) => {
    setBookingTopic(topic);
    const el = document.getElementById('book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ── 1. HERO (Studio Glow + Circular Dark Iris Reveal) ───────────── */}
      <section className="hero" id="hero" ref={heroRef} data-ground="light">
        <div className="pin" ref={heroPinRef} onPointerMove={handleHeroPointerMove}>
          {/* Portrait centered in studio light */}
          <div className="poster-wrap">
            <div className="poster-stage">
              <img
                src={profileSrc}
                alt={`${siteInfo.fullName} portrait`}
                fetchPriority="high"
                onError={() => {
                  if (profileSrc !== siteInfo.profileFallbackImage) {
                    setProfileSrc(siteInfo.profileFallbackImage);
                  }
                }}
              />
            </div>
          </div>

          {/* Dark circular scroll flood */}
          <div className="flood" aria-hidden="true" />
          <div className="melt" aria-hidden="true" />

          {/* Split hero text */}
          <div className="herotext" ref={heroTextRef}>
            <div>
              <h1>{siteInfo.fullName}</h1>
              <p>
                PUCIT graduate and backend engineer in {siteInfo.location}. 2+ years building Laravel APIs, MySQL systems, and React apps.
              </p>
              <ul className="social">
                <li>
                  <a href={siteInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <IconLinkedIn />
                  </a>
                </li>
                <li>
                  <a href={siteInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <IconGitHub />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${siteInfo.email}`} aria-label="Email">
                    <IconMail />
                  </a>
                </li>
                <li>
                  <a href={siteInfo.phoneHref} aria-label="Phone">
                    <IconPhone />
                  </a>
                </li>
              </ul>
            </div>

            <div className="act">
              <p className="open-note">
                Taking on backend, API, and full-stack web projects — open to remote and Lahore roles.
              </p>
              <a className="pill" href="#work">
                See the projects
              </a>
              <a className="pill line" href="#book">
                Free consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. ABOUT (Dark Ink + Scroll-Lit Manifesto + Orbit Constellation) ─ */}
      <section className="about ink lap" id="about" data-ground="dark">
        <div className="wrap">
          <div className="about-grid">
            <div>
              <h2 className="lit" ref={litRef}>
                {manifestoWords.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className={`${idx < litCount ? 'on ' : ''}${accentWords.has(word) ? 'accent' : ''}`.trim()}
                  >
                    {word}{' '}
                  </span>
                ))}
              </h2>

              <dl className="facts">
                {aboutFacts.map((fact) => (
                  <div key={fact.title}>
                    <dt>{fact.title}</dt>
                    <dd>{fact.text}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="orbit-visual" aria-hidden="true">
              <div className="orbit-ring r1" />
              <div className="orbit-ring r2" />
              <div className="orbit-core">
                2+ YRS
                <br />
                BACKEND
              </div>
              <span className="orbit-node n1">Laravel</span>
              <span className="orbit-node n2">PHP 8</span>
              <span className="orbit-node n3">MySQL</span>
              <span className="orbit-node n4">REST API</span>
              <span className="orbit-node n5">React</span>
              <span className="orbit-node n6">PUCIT</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SPOTLIGHT PROJECT (Studio Light) ─────────────────────────── */}
      <section className="meter studio lap" id="work" data-ground="light">
        <div className="wrap">
          <div className="spotlight-grid">
            <div>
              <RiseHeading text={spotlightProject.headline} />
              <div className="brief">
                <p>{spotlightProject.description}</p>
                <dl className="figs">
                  {spotlightProject.figs.map((fig) => (
                    <div key={fig.label}>
                      <dt>{fig.val}</dt>
                      <dd>{fig.label}</dd>
                    </div>
                  ))}
                </dl>
                <div className="act">
                  <button
                    type="button"
                    className="pill dark"
                    onClick={() => setSelectedProject(spotlightProject)}
                  >
                    See full case study
                  </button>
                  <a
                    className="pill line"
                    href={spotlightProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconGitHub />
                    GitHub repo
                  </a>
                </div>
                <p className="note">{spotlightProject.note}</p>
              </div>
            </div>

            <div className="tilt-frame">
              <div
                ref={spotCardRef}
                className="tilt-card"
                data-cur="View project"
                onPointerMove={handleSpotTilt}
                onPointerLeave={resetSpotTilt}
                onClick={() => setSelectedProject(spotlightProject)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(spotlightProject);
                  }
                }}
              >
                <img src={spotlightProject.image} alt={spotlightProject.title} />
                <div className="tilt-caption">
                  <b>{spotlightProject.title}</b>
                  <em>{spotlightProject.tech_stack}</em>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. MORE PROJECTS (Dark Ink Split Sticky Preview) ────────────── */}
      <section className="more ink lap" id="more" data-ground="dark">
        <div className="wrap">
          <RiseHeading text="More projects" />
        </div>

        <div className="split">
          <ul className="rows">
            {moreProjects.map((proj, idx) => (
              <li key={proj.id} className={activeProjectIdx === idx ? 'on' : ''}>
                <button
                  type="button"
                  className="row-btn"
                  data-cur="Open case study"
                  onMouseEnter={() => setActiveProjectIdx(idx)}
                  onFocus={() => setActiveProjectIdx(idx)}
                  onClick={() => setSelectedProject(proj)}
                >
                  <b>{proj.title}</b>
                  <em>View details</em>
                  <span>{proj.summary}</span>
                  <small>{proj.meta}</small>
                </button>
              </li>
            ))}
          </ul>

          <div className="stick">
            <div
              className="preview-stage"
              data-cur="Open case study"
              onClick={() => setSelectedProject(activeProject)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(activeProject);
                }
              }}
              style={{ cursor: 'pointer' }}
            >
              {moreProjects.map((proj, idx) => (
                <img
                  key={proj.id}
                  src={proj.image}
                  alt={proj.title}
                  loading="lazy"
                  className={activeProjectIdx === idx ? 'active' : ''}
                />
              ))}
              <div className="preview-meta">
                <div>
                  <h3>{activeProject.title}</h3>
                  <span>{activeProject.category}</span>
                </div>
                <span style={{ color: '#f4f1ec', textDecoration: 'underline' }}>Inspect →</span>
              </div>
            </div>
          </div>
        </div>

        <div className="wrap">
          <a
            className="pill line"
            href={siteInfo.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconGitHub />
            See all projects on GitHub
          </a>
        </div>
      </section>

      {/* ── 5. EXPERIENCE & SKILLS (Studio Flat + 3D ID Badge) ──────────── */}
      <section className="exp studio flat lap" id="experience" data-ground="light">
        <div className="split">
          <div className="stick">
            <div
              ref={badgeRef}
              className="id-badge"
              onPointerMove={handleBadgeTilt}
              onPointerLeave={resetBadgeTilt}
              data-cur="Tilt badge"
            >
              <div className="id-badge-top">
                <span className="id-tag">{activeRole.badgeTag}</span>
                <span style={{ fontSize: '12px', color: '#f4d2d2', fontWeight: 600 }}>
                  {activeRole.badgeMeta}
                </span>
              </div>
              <div className="id-photo">
                <img src={profileSrc} alt={siteInfo.fullName} />
              </div>
              <h4>{siteInfo.fullName}</h4>
              <p className="id-role">{activeRole.title}</p>
              <div className="id-meta">
                <div>
                  <strong>Education:</strong> {siteInfo.educationShort}
                </div>
                <div>
                  <strong>Location:</strong> {siteInfo.location}
                </div>
                <div>
                  <strong>Phone:</strong> {siteInfo.phoneDisplay}
                </div>
                <div>
                  <strong>Email:</strong> {siteInfo.email}
                </div>
              </div>
            </div>
          </div>

          <div className="roles">
            <RiseHeading text="Experience and skills" />
            <ol id="roles">
              {roles.map((role, idx) => (
                <li
                  key={role.id}
                  className={activeRoleIdx === idx ? 'on' : ''}
                  onMouseEnter={() => setActiveRoleIdx(idx)}
                  onClick={() => setActiveRoleIdx(idx)}
                >
                  <h3>{role.title}</h3>
                  <p className="org">{role.org}</p>
                  <p className="when">{role.when}</p>
                  <p>{role.desc}</p>
                </li>
              ))}
            </ol>

            <div className="skills" id="skills">
              <h3>Press a skill, see where I used it</h3>
              <ul className="keys">
                {skillKeys.map((skill) => (
                  <li key={skill.id}>
                    <button
                      type="button"
                      aria-pressed={activeSkillId === skill.id}
                      onClick={() => setActiveSkillId(skill.id)}
                    >
                      {skill.name}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="told" aria-live="polite">
                <h4>{activeSkill.name}</h4>
                <p>{activeSkill.where}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SERVICES (Dark Ink Split Showcase) ───────────────────────── */}
      <section className="services ink lap" id="services" data-ground="dark">
        <div className="wrap offerhead">
          <RiseHeading text="What I can build for you" />
          <p className="stat">
            <b>2+</b>
            <span>years of hands-on web experience specializing in backend APIs and scalable Laravel systems</span>
          </p>
        </div>

        <div className="split">
          <ul className="rows">
            {services.map((svc, idx) => (
              <li key={svc.id} className={activeServiceIdx === idx ? 'on' : ''}>
                <button
                  type="button"
                  className="row-btn"
                  data-cur="Book this"
                  onMouseEnter={() => setActiveServiceIdx(idx)}
                  onFocus={() => setActiveServiceIdx(idx)}
                  onClick={() => selectServiceAndBook(svc.topic)}
                >
                  <b>{svc.title}</b>
                  <span>{svc.desc}</span>
                  <small>{svc.note}</small>
                  <em>Book a call →</em>
                </button>
              </li>
            ))}
          </ul>

          <div className="stick">
            <div className="service-visual">
              <div className="sv-idx">0{activeServiceIdx + 1}</div>
              <h3>{activeService.title}</h3>
              <p>{activeService.desc}</p>
              <span className="sv-tag">{activeService.metric}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. FREE CONSULTATION BOOKING + 3D FLIP TICKET ───────────────── */}
      <BookingSection
        topicOverride={bookingTopic}
        onClearTopicOverride={() => setBookingTopic('')}
      />

      {/* ── 8. CONTACT (Dark Ink + Mailbox Copy Bar) ────────────────────── */}
      <section className="contact ink lap" id="contact" data-ground="dark">
        <div className="wrap">
          <div>
            <RiseHeading text="Let’s work together" />
          </div>
          <div className="reach">
            <p>
              Available for backend &amp; full-stack client work, Laravel API builds, and developer roles in {siteInfo.location} or remote.
            </p>
            <div className="act">
              <a className="pill" href="#book">
                Book a free consultation
              </a>
              <a
                className="pill line"
                href={siteInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {siteInfo.phoneDisplay}
              </a>
            </div>

            <div className="mailbox">
              <a href={`mailto:${siteInfo.email}`}>
                <IconMail />
                {siteInfo.email}
              </a>
              <button
                type="button"
                className={copiedEmail ? 'done' : ''}
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copiedEmail ? <IconCheck /> : <IconCopy />}
                <span aria-live="polite">{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mailbox">
              <a href={siteInfo.phoneHref}>
                <IconPhone />
                {siteInfo.phoneDisplay}
              </a>
              <button
                type="button"
                className={copiedPhone ? 'done' : ''}
                onClick={handleCopyPhone}
                aria-label="Copy phone number"
              >
                {copiedPhone ? <IconCheck /> : <IconCopy />}
                <span aria-live="polite">{copiedPhone ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
