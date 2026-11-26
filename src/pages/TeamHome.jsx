import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShaidsLockup, Sparkle, TeamFolderIcon } from '../components/Graphics.jsx';
import SpectralTiles from '../components/SpectralTiles.jsx';
import { TEAM_2025 } from '../data/team2025.js';
import { TEAM_2026 } from '../data/team2026.js';

const PREVIEWS = {
  '2026-27': TEAM_2026.filter((member) => member.image).slice(0, 3),
  '2025-26': TEAM_2025.filter((member) => member.image).slice(0, 3),
};

const YEARS = [
  {
    id: '2026-27',
    year: '2026–27',
    label: 'Current Team',
    variant: 'current',
  },
  {
    id: '2025-26',
    year: '2025–26',
    label: 'Team Archive',
    variant: 'archive',
  },
];

export default function TeamHome() {
  const rootRef = useRef(null);
  const frameRef = useRef(0);

  useEffect(
    () => () => {
      window.cancelAnimationFrame(frameRef.current);
    },
    []
  );

  const handlePointerMove = (event) => {
    const node = rootRef.current;
    if (!node) return;
    const clientX = event.clientX;
    const clientY = event.clientY;

    if (frameRef.current) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      const x = (clientX / window.innerWidth - 0.5) * 2;
      const y = (clientY / window.innerHeight - 0.5) * 2;
      node.style.setProperty('--mx', `${(-x * 9).toFixed(2)}px`);
      node.style.setProperty('--my', `${(-y * 7).toFixed(2)}px`);
      node.style.setProperty('--px', `${clientX}px`);
      node.style.setProperty('--py', `${clientY}px`);
    });
  };

  return (
    <div
      ref={rootRef}
      className="landing"
      onPointerMove={handlePointerMove}
    >
      <div className="landing__bg" aria-hidden="true">
        <span className="landing__cursor" />
        <span className="landing__orb landing__orb--one" />
        <span className="landing__orb landing__orb--two" />
        <span className="landing__orb landing__orb--three" />
        <span className="landing__stars" />
        <Sparkle className="sparkle--hero" />
        <Sparkle className="sparkle--small sparkle--a" />
        <Sparkle className="sparkle--small sparkle--b" />
        <Sparkle className="sparkle--small sparkle--c" />
        <span className="hud-corner hud-corner--tl" />
        <span className="hud-corner hud-corner--tr" />
        <span className="hud-corner hud-corner--bl" />
        <span className="hud-corner hud-corner--br" />
      </div>

      <SpectralTiles tone="current" className="spectral--landing" columns={10} rows={6} />

      <main id="main" className="landing__main" tabIndex={-1}>
        <ShaidsLockup className="landing__brand" />
        <p className="landing__eyebrow">Datta Meghe College of Engineering</p>
        <h1 className="landing__title">
          <span>Meet the Team</span>
        </h1>
        <p className="landing__subtitle">Our Hive of Innovators</p>

        <nav className="landing__folders" aria-label="Choose an academic year">
          {YEARS.map((year) => (
            <Link
              key={year.id}
              to={`/team/${year.id}`}
              className={`folder-link folder-link--${year.variant}`}
              aria-label={`Open the ${year.label} for ${year.year}`}
            >
              <span className="folder-link__halo" aria-hidden="true" />
              <span className="folder-link__fan" aria-hidden="true">
                {PREVIEWS[year.id].map((member, index) => (
                  <span className="fan-card" key={member.id} style={{ '--fan': index }}>
                    <img src={member.image} alt="" loading="lazy" draggable={false} />
                  </span>
                ))}
              </span>
              <TeamFolderIcon variant={year.variant} />
              <span className="folder-link__year">{year.year}</span>
              <span className="folder-link__label">{year.label}</span>
            </Link>
          ))}
        </nav>

        <div className="landing__foot" aria-hidden="true">
          <span className="landing__foot-rule" />
          <Sparkle className="sparkle--foot" />
          <span className="landing__foot-rule landing__foot-rule--flip" />
        </div>
        <p className="landing__hint">Select an academic year to explore the team</p>
      </main>
    </div>
  );
}
