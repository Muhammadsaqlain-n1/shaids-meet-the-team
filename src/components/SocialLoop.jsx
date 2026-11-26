import LogoLoop from './reactbits/LogoLoop.jsx';
import { HugeiconsIcon } from '@hugeicons/react';
import { GithubIcon, InstagramIcon, Linkedin01Icon, GlobalIcon } from '@hugeicons/core-free-icons';
import { SOCIETY_LINKS } from '../data/siteLinks.js';

const iconProps = { size: 22, strokeWidth: 1.7 };

const SOCIAL_LOGOS = [
  {
    node: <HugeiconsIcon icon={GithubIcon} {...iconProps} />,
    title: 'GitHub',
    href: SOCIETY_LINKS.github,
    hoverColor: '#e9e9ee',
  },
  {
    node: <HugeiconsIcon icon={InstagramIcon} {...iconProps} />,
    title: 'Instagram',
    href: SOCIETY_LINKS.instagram,
    hoverColor: '#ff7ab8',
  },
  {
    node: <HugeiconsIcon icon={Linkedin01Icon} {...iconProps} />,
    title: 'LinkedIn',
    href: SOCIETY_LINKS.linkedin,
    hoverColor: '#7fb5ff',
  },
  {
    node: <HugeiconsIcon icon={GlobalIcon} {...iconProps} />,
    title: 'shaidsdmce.app',
    href: SOCIETY_LINKS.website,
    hoverColor: '#c9b6ff',
  },
];

/**
 * A slow, draggable LogoLoop marquee of the official SHAIDS social channels.
 * Pauses on hover/focus; frozen under prefers-reduced-motion by LogoLoop itself.
 */
export default function SocialLoop() {
  return (
    <section className="social-loop" aria-labelledby="social-loop-heading">
      <div className="social-loop__inner">
        <p className="social-loop__eyebrow" id="social-loop-heading">
          Stay in the loop
        </p>
        <LogoLoop
          logos={SOCIAL_LOGOS}
          speed={55}
          direction="left"
          logoHeight={24}
          gap={44}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutWidth={0.1}
          labels="inline"
          intro={false}
          draggable
          ariaLabel="SHAIDS social links"
          className="social-loop__marquee"
        />
      </div>
    </section>
  );
}
