import { useNavigate } from 'react-router-dom';
import GlassIcons from './reactbits/GlassIcons.jsx';

const SparkleIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v3M12 18v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M3 12h3M18 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
    <circle cx="12" cy="12" r="3.4" />
  </svg>
);

const GridIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" />
  </svg>
);

export default function AcademicYearNavigation({ activeYear }) {
  const navigate = useNavigate();

  const visit = (href) => (event) => {
    event.preventDefault();
    if (href !== window.location.pathname) navigate(href);
  };

  const items = [
    {
      id: 'ay-2026-27',
      label: 'AY 2026–27',
      href: '/team/2026-27',
      icon: SparkleIcon,
      color: 'purple',
      active: activeYear === '2026-27',
      onClick: visit('/team/2026-27'),
    },
    {
      id: 'ay-2025-26',
      label: 'AY 2025–26',
      href: '/team/2025-26',
      icon: GridIcon,
      color: 'teal',
      active: activeYear === '2025-26',
      onClick: visit('/team/2025-26'),
    },
  ];

  return (
    <nav className="year-nav" aria-label="Academic year">
      <GlassIcons
        items={items}
        size={82}
        gap={42}
        columns={2}
        roundness={0.56}
        refraction={0.85}
        bevel={0.62}
        dispersion={0.22}
        frost={0.18}
        shine={0.92}
        tint="#c9b6ff"
        tintOpacity={0.14}
        plate="tilt"
        tilt={26}
        spread={0.55}
        hover="lift"
        parallax={1}
        labels="always"
        intro
        theme="dark"
        className="year-nav__icons"
      />
    </nav>
  );
}
