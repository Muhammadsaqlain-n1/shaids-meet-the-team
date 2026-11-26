import { useEffect, useRef } from 'react';
import ProfileCard from './reactbits/ProfileCard.jsx';
import { HugeiconsIcon } from '@hugeicons/react';
import { GithubIcon, InstagramIcon } from '@hugeicons/core-free-icons';
import { SOCIETY_LINKS } from '../data/siteLinks.js';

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

function MemberSocials({ member }) {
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
      >
        <HugeiconsIcon icon={InstagramIcon} size={16} strokeWidth={1.9} />
      </a>
    </div>
  );
}

/**
 * Responsive grid of the exact ProfileCards from the screenshot:
 * photo tile, name + role, GitHub/Instagram icons top-right.
 *
 * `originRef` returns the folder's mouth in viewport coordinates. Har card usi
 * point se ud kar apne grid slot tak jaata hai — bilkul folder se nikalte hue.
 */
export default function TeamGallery({ members, label, originRef, collapse = false }) {
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;

    let startFrame = 0;
    let measureFrame = 0;

    // Safety net: agar rAF throttle ho jaaye to bhi cards dikhein.
    const safetyTimer = window.setTimeout(() => {
      grid.dataset.distribute = 'on';
    }, 700);

    // Pehle layout settle hone do (grid upar insert hota hai + scroll anchoring),
    // phir folder ka exact position aur har card ka slot naapo.
    measureFrame = window.requestAnimationFrame(() => {
      const origin = originRef?.();
      const bounds = grid.getBoundingClientRect();
      const point = origin ?? {
        x: bounds.left + bounds.width / 2,
        y: bounds.bottom + 180,
      };
      const items = Array.from(grid.querySelectorAll('.team-grid__item'));

      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const jitter = ((index % 5) - 2) * 10;
        item.style.setProperty('--from-x', `${Math.round(point.x - centerX + jitter)}px`);
        item.style.setProperty('--from-y', `${Math.round(point.y - centerY)}px`);
        item.style.setProperty('--from-rot', `${(((index % 4) - 1.5) * 9).toFixed(2)}deg`);
      });

      startFrame = window.requestAnimationFrame(() => {
        grid.dataset.distribute = 'on';
      });
    });

    return () => {
      window.clearTimeout(safetyTimer);
      window.cancelAnimationFrame(measureFrame);
      window.cancelAnimationFrame(startFrame);
      delete grid.dataset.distribute;
    };
  }, [members, originRef]);

  if (!members.length) return null;

  return (
    <ul className="team-grid" aria-label={label} ref={gridRef} data-collapse={collapse ? 'on' : undefined}>
      {members.map((member, index) => {
        const photoMissing = !member.image || member.imageMissing;
        return (
          <li
            key={member.id}
            className={`member-card team-grid__item${photoMissing ? ' member-card--missing' : ''}`}
            style={{ '--grid-index': index }}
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
            <MemberSocials member={member} />
          </li>
        );
      })}
    </ul>
  );
}
