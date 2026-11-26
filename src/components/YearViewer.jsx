import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CubeMark, GlobeMark, ShaidsLockup } from './Graphics.jsx';
import SpectralTiles from './SpectralTiles.jsx';
import { TEAM_2025, TEAM_2025_SOURCE } from '../data/team2025.js';
import { TEAM_2026 } from '../data/team2026.js';

const CONFIG = {
  archive: {
    members: TEAM_2025,
    windowTitle: 'SHAIDS – Archive Viewer',
    heading: 'The people who built the hive',
    subheading: 'Academic Year 2025-26 · Legacy Committee',
    tagline: 'A legacy of innovation',
    artwork: 'globe',
    status: (count) => `SHAIDS Archive :: AY 2025-26 :: ${count} Records`,
    years: [
      { id: '2025-26', label: '2025 – 26', active: true },
      { id: '2026-27', label: '2026 – 27', active: false },
    ],
    recordEyebrow: 'SHAIDS Archive · AY 2025-26',
    source: TEAM_2025_SOURCE,
  },
  current: {
    members: TEAM_2026,
    windowTitle: 'SHAIDS // TEAM 2026-27',
    heading: 'Academic Year 2026-27',
    subheading: 'Our current leadership, driving SHAIDS forward.',
    tagline: 'Build • Innovate • Belong',
    artwork: 'cubes',
    status: (count) => `SHAIDS Team 2026-27 :: ${count} Members Loaded...`,
    years: [
      { id: '2026-27', label: 'AY 2026-27', active: true },
      { id: '2025-26', label: 'AY 2025-26', active: false },
    ],
    recordEyebrow: 'SHAIDS Team · AY 2026-27',
    source: 'Official SHAIDS committee roster for AY 2026–27.',
  },
};

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function pad(value) {
  return String(value).padStart(2, '0');
}

function MemberPhoto({ member, className = '' }) {
  const missing = !member.image || member.imageMissing;

  if (missing) {
    return (
      <span className={`member__placeholder ${className}`} aria-hidden="true">
        <span className="member__initials">{initials(member.name)}</span>
        <small>Portrait pending</small>
      </span>
    );
  }

  return (
    <img
      className={className}
      src={member.image}
      alt={`${member.name}, ${member.role}`}
      loading="lazy"
      draggable={false}
    />
  );
}

function MemberRecord({
  member,
  index,
  total,
  variant,
  config,
  onClose,
  onPrev,
  onNext,
}) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, onPrev, onNext]);

  const socials = member.socials ?? {};

  return (
    <div className={`record record--${variant}`} role="presentation" onMouseDown={onClose}>
      <div
        className="record__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="record-name"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="record__close" type="button" onClick={onClose} aria-label="Close record">
          ×
        </button>

        <div className="record__photo">
          <MemberPhoto member={member} />
          <span className="record__photo-scan" aria-hidden="true" />
        </div>

        <div className="record__meta">
          <p className="record__eyebrow">{config.recordEyebrow}</p>
          <h2 className="record__name" id="record-name">
            {member.name}
          </h2>
          <p className="record__role">{member.role}</p>
          <span className="record__rule" aria-hidden="true" />

          {(() => {
            const cleanId = member.id.replace(/-/g, '');
            const linkedinUrl =
              socials.linkedin || `https://www.linkedin.com/in/${member.id}`;
            const githubUrl =
              socials.github || `https://github.com/${cleanId}`;
            const instagramUrl =
              socials.instagram || `https://www.instagram.com/${cleanId}/`;

            return (
              <div className="record__socials">
                <a
                  className="record__social record__social--linkedin"
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
                <a
                  className="record__social record__social--github"
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
                <a
                  className="record__social record__social--instagram"
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram ↗
                </a>
              </div>
            );
          })()}

          <div className="record__actions">
            <button className="record__back" type="button" onClick={onClose}>
              <span aria-hidden="true">▢</span> Close record
            </button>

            <div className="record__nav" role="group" aria-label="Browse member records">
              <button className="record__step" type="button" onClick={onPrev} aria-label="Previous member">
                ‹
              </button>
              <span className="record__counter">
                {pad(index + 1)} / {pad(total)}
              </span>
              <button className="record__step" type="button" onClick={onNext} aria-label="Next member">
                ›
              </button>
            </div>
          </div>
          <p className="record__hint">Use ← → to browse the roster</p>
        </div>
      </div>
    </div>
  );
}

export default function YearViewer({ variant = 'archive' }) {
  const config = CONFIG[variant];
  const { members } = config;
  const isArchive = variant === 'archive';
  const viewerRef = useRef(null);
  const frameRef = useRef(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isMaximized, setIsMaximized] = useState(false);
  const selected = selectedIndex === null ? null : members[selectedIndex];

  const closeRecord = useCallback(() => setSelectedIndex(null), []);
  const prevRecord = useCallback(
    () => setSelectedIndex((current) => (current === null ? current : (current - 1 + members.length) % members.length)),
    [members.length]
  );
  const nextRecord = useCallback(
    () => setSelectedIndex((current) => (current === null ? current : (current + 1) % members.length)),
    [members.length]
  );

  useEffect(() => () => window.cancelAnimationFrame(frameRef.current), []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMaximized && selectedIndex === null) {
        setIsMaximized(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMaximized, selectedIndex]);

  const handlePointerMove = (event) => {
    const node = viewerRef.current;
    if (!node) return;
    const clientX = event.clientX;
    const clientY = event.clientY;

    if (frameRef.current) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      const bounds = node.getBoundingClientRect();
      node.style.setProperty('--vx', `${clientX - bounds.left}px`);
      node.style.setProperty('--vy', `${clientY - bounds.top}px`);
    });
  };

  return (
    <div
      ref={viewerRef}
      className={`viewer viewer--${variant}`}
      onPointerMove={handlePointerMove}
    >
      <div className="viewer__bg" aria-hidden="true" />
      <SpectralTiles
        tone={isArchive ? 'archive' : 'current'}
        className="spectral--viewer"
        columns={10}
        rows={7}
      />
      <span className="viewer__glow" aria-hidden="true" />
      <div className="viewer__frame" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="viewer__ghost" aria-hidden="true">
        <p>Datta Meghe College of Engineering</p>
        <span>Meet the Team</span>
      </div>

      <main id="main" className="viewer__main" tabIndex={-1}>
        <section
          className={`window ${isMaximized ? 'window--maximized' : ''}`}
          aria-labelledby={`viewer-heading-${variant}`}
        >
          <span className="window__scan" aria-hidden="true" />

          <header className="window__bar">
            <span className="window__bar-label">
              <span className="window__badge" aria-hidden="true" />
              {config.windowTitle}
            </span>
            <span className="window__buttons">
              <button
                type="button"
                className={`window__button window__button--maximize ${isMaximized ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMaximized((prev) => !prev);
                }}
                aria-label={isMaximized ? 'Restore window size' : 'Maximize window'}
                title={isMaximized ? 'Restore' : 'Maximize'}
              >
                {isMaximized ? '❐' : '□'}
              </button>
              <Link
                className="window__button window__button--close"
                to="/"
                aria-label="Close and return to the team folders"
                title="Close"
              >
                ×
              </Link>
            </span>
          </header>

          <div className="window__body">
            <aside className="window__side">
              <ShaidsLockup className="side__brand" />

              <span className="side__divider" aria-hidden="true" />

              {isArchive ? <p className="side__caption">Academic Year</p> : null}

              <nav className="side__years" aria-label="Switch academic year">
                {config.years.map((year) => (
                  <Link
                    key={year.id}
                    to={`/team/${year.id}`}
                    className={`side__year${year.active ? ' side__year--active' : ''}`}
                    aria-current={year.active ? 'page' : undefined}
                  >
                    <span className="side__year-arrow" aria-hidden="true">
                      ▶
                    </span>
                    {year.label}
                  </Link>
                ))}
              </nav>

              {isArchive ? (
                <>
                  <div className="side__art" aria-hidden="true">
                    <GlobeMark className="side__art-svg" />
                    <span className="side__art-star side__art-star--one" />
                    <span className="side__art-star side__art-star--two" />
                  </div>
                  <p className="side__tagline">{config.tagline}</p>
                </>
              ) : (
                <>
                  <p className="side__tagline side__tagline--current">{config.tagline}</p>
                  <div className="side__art side__art--current" aria-hidden="true">
                    <CubeMark className="side__art-svg" />
                  </div>
                </>
              )}
            </aside>

            <div className="window__main">
              <div className="window__heading">
                <h1 className="window__title" id={`viewer-heading-${variant}`}>
                  {config.heading}
                </h1>
                <span className="window__count">{members.length} Members</span>
              </div>
              <p className="window__sub">{config.subheading}</p>

              <ul className="roster">
                {members.map((member, index) => (
                  <li className="roster__item" key={member.id} style={{ '--i': index }}>
                    <button
                      type="button"
                      className="member"
                      onClick={() => setSelectedIndex(index)}
                      aria-label={`Open record for ${member.name}, ${member.role}`}
                    >
                      <span className="member__photo">
                        <MemberPhoto member={member} />
                        <span className="member__shine" aria-hidden="true" />
                      </span>
                      <span className="member__info">
                        <span className="member__name">{member.name}</span>
                        <span className="member__role">{member.role}</span>
                        {!isArchive && (
                          <span className="member__chevrons" aria-hidden="true">
                            ›››
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <footer className="window__status">
            <span className="window__status-text">
              <i aria-hidden="true" />
              {config.status(members.length)}
            </span>
            <Link className="window__close" to="/">
              <span aria-hidden="true">▢</span> Close
            </Link>
          </footer>
        </section>

        <p className="sr-only">
          {config.source} Use the academic year links to switch rosters, or close the viewer to
          return to the team folders.
        </p>
      </main>

      {selected && (
        <MemberRecord
          key={selected.id}
          member={selected}
          index={selectedIndex}
          total={members.length}
          variant={variant}
          config={config}
          onClose={closeRecord}
          onPrev={prevRecord}
          onNext={nextRecord}
        />
      )}
    </div>
  );
}
