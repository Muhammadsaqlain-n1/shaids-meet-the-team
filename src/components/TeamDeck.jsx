import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ProfileCard from './reactbits/ProfileCard.jsx';
import { HugeiconsIcon } from '@hugeicons/react';
import { GithubIcon, InstagramIcon } from '@hugeicons/core-free-icons';
import { SOCIETY_LINKS } from '../data/siteLinks.js';

const VISIBLE_DESKTOP = 2;
const VISIBLE_MOBILE = 1;

function useCompactDeck() {
  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches
  );

  useEffect(() => {
    const query = window.matchMedia('(max-width: 700px)');
    const onChange = (event) => setCompact(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return compact;
}

/**
 * A member's own GitHub/Instagram link when one is verified, otherwise the
 * official SHAIDS account. The aria-label always names the real destination so
 * a society link is never passed off as a personal profile.
 */
function socialTarget(member, network) {
  const personal = member.socials?.[network];
  if (personal) {
    return {
      href: personal,
      label: `${member.name} on ${network === 'github' ? 'GitHub' : 'Instagram'}`,
    };
  }
  return {
    href: SOCIETY_LINKS[network],
    label: `SHAIDS on ${network === 'github' ? 'GitHub' : 'Instagram'}`,
  };
}

function MemberSocials({ member, focusable = true }) {
  const github = socialTarget(member, 'github');
  const instagram = socialTarget(member, 'instagram');

  return (
    <div className="member-card__socials">
      <a
        className="member-card__social member-card__social--github"
        href={github.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${github.label} (opens in a new tab)`}
        title={github.label}
        tabIndex={focusable ? undefined : -1}
        onClick={(event) => event.stopPropagation()}
      >
        <HugeiconsIcon icon={GithubIcon} size={16} strokeWidth={1.9} />
      </a>
      <a
        className="member-card__social member-card__social--instagram"
        href={instagram.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${instagram.label} (opens in a new tab)`}
        title={instagram.label}
        tabIndex={focusable ? undefined : -1}
        onClick={(event) => event.stopPropagation()}
      >
        <HugeiconsIcon icon={InstagramIcon} size={16} strokeWidth={1.9} />
      </a>
    </div>
  );
}

function Chevron({ direction }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={direction === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Fanned deck of the SHAIDS ProfileCards. Clicking a card brings it forward;
 * "Open" reveals the member's portrait, role and verified social links.
 */
export default function TeamDeck({ members, label }) {
  const compact = useCompactDeck();
  const visible = compact ? VISIBLE_MOBILE : VISIBLE_DESKTOP;
  const count = members.length;
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  const step = useCallback(
    (direction) => setActive((current) => (current + direction + count) % count),
    [count]
  );

  const openMember = openIndex === null ? null : members[openIndex];
  const activeMember = members[active];

  useEffect(() => {
    if (openIndex === null) return undefined;

    const panel = panelRef.current;
    const previous = document.activeElement;
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpenIndex(null);
        return;
      }
      if (event.key !== 'Tab' || !panel) return;
      const nodes = Array.from(panel.querySelectorAll('a[href], button:not([disabled])'));
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [openIndex]);

  if (!count) return null;

  const onStageKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpenIndex(active);
    }
  };

  return (
    <section className="team-deck" aria-label={label}>
      <div
        className="team-deck__stage"
        role="group"
        aria-roledescription="carousel"
        aria-label={`${activeMember.name}, ${activeMember.role}. Use the left and right arrow keys to browse.`}
        tabIndex={0}
        onKeyDown={onStageKeyDown}
      >
        <ul className="team-deck__list">
          {members.map((member, index) => {
            const relative = (index - active + count) % count;
            const signed = relative > count / 2 ? relative - count : relative;
            const distance = Math.abs(signed);
            const away = distance > visible;
            const isActive = index === active;
            const photoMissing = !member.image || member.imageMissing;

            return (
              <li
                key={member.id}
                className={`member-card team-deck__card${photoMissing ? ' member-card--missing' : ''}`}
                data-active={isActive ? 'true' : undefined}
                data-away={away ? 'true' : undefined}
                aria-hidden={away ? 'true' : undefined}
                style={{
                  '--deck-rel': signed,
                  '--deck-abs': distance,
                  zIndex: 60 - distance,
                  opacity: away ? 0 : 1 - Math.min(distance, visible) * 0.08,
                  pointerEvents: away ? 'none' : 'auto',
                }}
                onClick={() => setActive(index)}
              >
                <ProfileCard
                  avatarUrl={photoMissing ? '' : member.image}
                  name={member.name}
                  title={member.role}
                  showUserInfo={false}
                  theme="dark"
                  backdropColor="#2b0b52"
                  radius={18}
                  holo={0.5}
                  glare={0.45}
                  tiltStrength={8}
                  parallax={6}
                  intro={false}
                  enableTilt
                  className="member-card__profile"
                />
                <MemberSocials member={member} focusable={!away} />
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="team-deck__nav team-deck__nav--prev"
          aria-label="Previous member"
          onClick={() => step(-1)}
        >
          <Chevron direction="prev" />
        </button>
        <button
          type="button"
          className="team-deck__nav team-deck__nav--next"
          aria-label="Next member"
          onClick={() => step(1)}
        >
          <Chevron direction="next" />
        </button>
      </div>

      <div className="team-deck__controls">
        <p className="team-deck__selection" aria-live="polite">
          <strong>{activeMember.name}</strong> selected
        </p>
        <button type="button" className="team-deck__open" onClick={() => setOpenIndex(active)}>
          Open
        </button>
      </div>

      {openMember &&
        createPortal(
          <div
            className="member-dialog"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setOpenIndex(null);
            }}
          >
          <div
            className="member-dialog__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="member-dialog-title"
            ref={panelRef}
          >
            <button
              type="button"
              className="member-dialog__close"
              aria-label="Close member details"
              onClick={() => setOpenIndex(null)}
              ref={closeRef}
            >
              <CloseGlyph />
            </button>

            <div
              className={`member-dialog__photo${
                openMember.image && !openMember.imageMissing ? '' : ' member-dialog__photo--missing'
              }`}
            >
              {openMember.image && !openMember.imageMissing && (
                <img src={openMember.image} alt={`${openMember.name}, ${openMember.role}`} />
              )}
            </div>

            <div className="member-dialog__body">
              <p className="member-dialog__eyebrow">SHAIDS Committee</p>
              <h2 className="member-dialog__name" id="member-dialog-title">
                {openMember.name}
              </h2>
              <p className="member-dialog__role">{openMember.role}</p>

              <div className="member-dialog__links">
                {['github', 'instagram'].map((network) => {
                  const target = socialTarget(openMember, network);
                  const Icon = network === 'github' ? GithubIcon : InstagramIcon;
                  return (
                    <a
                      key={network}
                      className={`member-dialog__link member-dialog__link--${network}`}
                      href={target.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${target.label} (opens in a new tab)`}
                    >
                      <HugeiconsIcon icon={Icon} size={18} strokeWidth={1.8} />
                      {network === 'github' ? 'GitHub' : 'Instagram'}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
          </div>,
          document.body
        )}
    </section>
  );
}
