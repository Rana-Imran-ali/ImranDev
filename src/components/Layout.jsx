import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { siteInfo } from '../data/portfolioData';
import CustomCursor from './CustomCursor';
import { IconGitHub, IconLinkedIn, IconMail, IconPhone } from './Icons';

const navLinks = [
  { label: 'About', hash: 'about' },
  { label: 'Projects', hash: 'work' },
  { label: 'Experience', hash: 'experience' },
  { label: 'Services', hash: 'services' },
  { label: 'Contact', hash: 'contact' },
];

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isNight, setIsNight] = useState(false);
  const [isSolid, setIsSolid] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.documentElement.classList.remove('menu-open');
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setIsSolid(y > 60);

      if (menuOpen) {
        setIsHidden(false);
      } else if (y > 160 && y > lastY + 4) {
        setIsHidden(true);
      } else if (y < lastY - 4 || y <= 160) {
        setIsHidden(false);
      }
      lastY = y;

      // Detect ground theme behind navbar center
      const probeY = 38;
      const sections = document.querySelectorAll('section[data-ground], footer[data-ground]');
      let foundGround = location.pathname === '/projects' ? 'dark' : 'light';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          foundGround = sec.getAttribute('data-ground') || 'light';
        }
      }
      setIsNight(foundGround === 'dark');

      if (location.pathname === '/') {
        let current = '';
        for (const item of navLinks) {
          const el = document.getElementById(item.hash);
          if (el && el.getBoundingClientRect().top <= 220) {
            current = item.hash;
          }
        }
        setActiveHash(current);
      } else {
        setActiveHash('');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname, menuOpen]);

  const goTo = (hash) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${hash}`);
      return;
    }
    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <CustomCursor />

      <header
        id="nav"
        className={`${isSolid ? 'solid ' : ''}${isNight ? 'night ' : ''}${isHidden ? 'hide' : ''}`.trim()}
      >
        <Link className="logo" to="/" aria-label="imrandev, back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {siteInfo.brandLeft}
          <em>{siteInfo.brandAccent}</em>
        </Link>

        <nav id="menu" aria-label="Main">
          {navLinks.map((item) => (
            <a
              key={item.hash}
              href={`${import.meta.env.BASE_URL}#${item.hash}`}
              className={activeHash === item.hash ? 'on' : ''}
              onClick={(e) => {
                e.preventDefault();
                goTo(item.hash);
              }}
            >
              {item.label}
            </a>
          ))}
          <Link to="/projects" className={location.pathname === '/projects' ? 'on' : ''}>
            All projects
          </Link>
          <a
            className="only"
            href={`${import.meta.env.BASE_URL}#book`}
            onClick={(e) => {
              e.preventDefault();
              goTo('book');
            }}
          >
            Free consultation
          </a>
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
        </nav>

        <a
          className="pill small"
          id="bookA"
          href={`${import.meta.env.BASE_URL}#book`}
          onClick={(e) => {
            e.preventDefault();
            goTo('book');
          }}
        >
          Book a call
        </a>

        <button
          id="burger"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <b />
          <b />
        </button>
      </header>

      <main id="top">{children}</main>

      <footer className="ink" data-ground="dark">
        <div className="wrap cols">
          <div className="brand">
            <Link className="logo" to="/" aria-label="imrandev, back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              {siteInfo.brandLeft}
              <em>{siteInfo.brandAccent}</em>
            </Link>
            <p>
              Backend engineering and full-stack web development by {siteInfo.fullName}. {siteInfo.educationShort} based in {siteInfo.location}.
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

          <nav aria-label="Footer">
            <h3>Explore</h3>
            {navLinks.map((item) => (
              <a
                key={item.hash}
                href={`${import.meta.env.BASE_URL}#${item.hash}`}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(item.hash);
                }}
              >
                {item.label}
              </a>
            ))}
            <Link to="/projects">All projects</Link>
          </nav>

          <div>
            <h3>Contact</h3>
            <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
            <a href={siteInfo.phoneHref}>{siteInfo.phoneDisplay}</a>
            <a
              href={`${import.meta.env.BASE_URL}#book`}
              onClick={(e) => {
                e.preventDefault();
                goTo('book');
              }}
            >
              Book a free consultation
            </a>
          </div>
        </div>

        <div className="wrap legal">
          <p>© {new Date().getFullYear()} {siteInfo.fullName}. All rights reserved.</p>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
