import { Link } from 'react-router-dom';
import RiseHeading from '../components/RiseHeading';

export default function NotFoundPage() {
  return (
    <section
      className="ink"
      data-ground="dark"
      style={{
        minHeight: '80svh',
        display: 'grid',
        placeItems: 'center',
        padding: '120px var(--g) 80px',
        textAlign: 'center',
      }}
    >
      <div>
        <div style={{ font: 'italic 900 clamp(76px, 14vw, 180px)/0.95 var(--d)', color: 'var(--or)', letterSpacing: '-0.06em' }}>
          404
        </div>
        <RiseHeading as="h1" text="Page not found" />
        <p style={{ color: '#f4d2d2', maxWidth: '30em', margin: '18px auto 32px' }}>
          The page you are looking for doesn&apos;t exist or may have moved.
        </p>
        <div className="act" style={{ justifyContent: 'center' }}>
          <Link to="/" className="pill">
            Back to home
          </Link>
          <Link to="/projects" className="pill line">
            See projects
          </Link>
        </div>
      </div>
    </section>
  );
}
