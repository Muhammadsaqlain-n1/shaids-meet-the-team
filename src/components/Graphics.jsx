import { useId } from 'react';

/** Glowing folder artwork used on the landing page. */
export function TeamFolderIcon({ variant = 'current' }) {
  const rawId = useId();
  const id = rawId.replace(/:/g, '');
  const archive = variant === 'archive';
  const back = `back-${id}`;
  const front = `front-${id}`;
  const shine = `shine-${id}`;

  return (
    <svg
      className="folder-icon__svg"
      viewBox="0 0 200 156"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={back} x1="0" y1="0" x2="1" y2="1">
          {archive ? (
            <>
              <stop offset="0" stopColor="#8a6530" />
              <stop offset="1" stopColor="#c49c5a" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#2b3fd0" />
              <stop offset="1" stopColor="#4d7bff" />
            </>
          )}
        </linearGradient>
        <linearGradient id={front} x1="0" y1="0" x2="0.7" y2="1">
          {archive ? (
            <>
              <stop offset="0" stopColor="#e3c184" />
              <stop offset="0.55" stopColor="#c9a25c" />
              <stop offset="1" stopColor="#a97f3f" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#8f7bff" />
              <stop offset="0.5" stopColor="#4a5df0" />
              <stop offset="1" stopColor="#2f3bc4" />
            </>
          )}
        </linearGradient>
        <linearGradient id={shine} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* back panel + tab */}
      <path
        d="M16 44c0-10 8-18 18-18h44c5 0 10 2 13 6l11 12h64c10 0 18 8 18 18v72c0 10-8 18-18 18H34c-10 0-18-8-18-18Z"
        fill={`url(#${back})`}
        stroke={archive ? '#f3dca8' : '#a8c9ff'}
        strokeOpacity="0.75"
        strokeWidth="1.5"
      />

      {/* front flap */}
      <path
        d="M24 62c0-9 7-16 16-16h120c9 0 16 7 16 16v62c0 9-7 16-16 16H40c-9 0-16-7-16-16Z"
        fill={`url(#${front})`}
        stroke={archive ? '#f6e3b6' : '#b9d6ff'}
        strokeOpacity="0.9"
        strokeWidth="1.6"
      />

      {/* top sheen */}
      <path
        d="M40 52h120c5 0 9 2 12 5l-4-5c-3-4-7-6-12-6H40c-5 0-9 2-12 6l-2 6c3-4 8-6 14-6Z"
        fill={`url(#${shine})`}
        opacity="0.65"
      />

      {/* inner emblem */}
      <g
        fill="none"
        stroke={archive ? '#4a381c' : '#dbe8ff'}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.95"
      >
        {archive ? (
          <>
            <path d="M78 80h44l-3-9H81Z" />
            <rect x="82" y="80" width="36" height="27" rx="1.5" />
            <path d="M96 90h8" />
          </>
        ) : (
          <>
            <circle cx="100" cy="84" r="7" />
            <path d="M88 104c0-7 5-13 12-13s12 6 12 13" />
            <circle cx="79" cy="90" r="5" />
            <path d="M70 104c0-5 4-9 9-9" />
            <circle cx="121" cy="90" r="5" />
            <path d="M121 95c5 0 9 4 9 9" />
          </>
        )}
      </g>
    </svg>
  );
}

/**
 * Official SHAIDS badge (Students Hive of AI & DS, DMCE) used as the mark.
 */
export function ShaidsMark({ className = '' }) {
  return (
    <img
      className={className}
      src="/shaids-logo.png"
      alt=""
      draggable={false}
    />
  );
}

/** Emblem plus the SHAIDS / DMCE wordmark, used in the viewer sidebars. */
export function ShaidsLockup({ className = '', markClassName = '' }) {
  return (
    <span className={`shaids-lockup ${className}`.trim()}>
      <ShaidsMark className={`shaids-lockup__mark ${markClassName}`.trim()} />
      <span className="shaids-lockup__copy">
        <span className="shaids-lockup__name">SHAIDS</span>
        <span className="shaids-lockup__sub">DMCE</span>
      </span>
    </span>
  );
}

/** Wireframe globe for the archive sidebar. */
export function GlobeMark({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="60" cy="60" r="38" />
      <ellipse cx="60" cy="60" rx="38" ry="13" />
      <ellipse cx="60" cy="60" rx="38" ry="26" />
      <ellipse cx="60" cy="60" rx="13" ry="38" />
      <ellipse cx="60" cy="60" rx="26" ry="38" />
      <path d="M22 60h76" />
      <path d="M30 40h60M30 80h60" />
    </svg>
  );
}

/** Stacked isometric cubes for the current-team sidebar. */
export function CubeMark({ className = '' }) {
  const cube = (y) => (
    <g key={y}>
      <path d={`M60 ${y} 96 ${y + 18} 60 ${y + 36} 24 ${y + 18}Z`} />
      <path d={`M24 ${y + 18}v14l36 18V${y + 36}Z`} />
      <path d={`M96 ${y + 18}v14L60 ${y + 50}V${y + 36}Z`} />
    </g>
  );

  return (
    <svg
      className={className}
      viewBox="0 0 120 112"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {[0, 30, 60].map((y) => cube(y))}
    </svg>
  );
}

/** Four-point sparkle used across the landing page. */
export function Sparkle({ className = '' }) {
  return (
    <span className={`sparkle ${className}`} aria-hidden="true">
      <span className="sparkle__core" />
    </span>
  );
}
