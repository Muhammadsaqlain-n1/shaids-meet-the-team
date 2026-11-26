import GhostFibers from './reactbits/GhostFibers.jsx';

/**
 * Ambient GhostFibers layer for the SHAIDS cosmic theme.
 *
 * Sits behind all page content (`.cosmos-bg` at z-index -3, grain overlay on top
 * at z-index -1). Disabled entirely under `prefers-reduced-motion: reduce` so the
 * static cosmos remains; the WebGL layer is pointer-events:none and
 * aria-hidden, giving no interactive affordances.
 */
export default function GhostFibersBackground() {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) return null;

  return (
    <div className="ghost-fibers-bg" aria-hidden="true">
      <GhostFibers
        glowColor="#8b5cf6"
        secondaryColor="#3c0a63"
        lineColor="#c9b6ff"
        gradient="depth"
        layers={3}
        waves={1}
        twist={1.2}
        threads={64}
        volume={0.7}
        spread={1}
        scale={1}
        rotation={14}
        perspective={0.65}
        density={1}
        thickness={1}
        fiberStyle="dots"
        tips={0.35}
        foldGlow={1}
        speed={0.45}
        flow={0.4}
        rollSpeed={0.15}
        depthOfField={0.85}
        focusDepth={0}
        particles={0.5}
        sparkle={0.5}
        glow={0.8}
        brightness={0.9}
        vignette={0.32}
        grain={0.06}
        mouseInteraction
        hoverEffect="focus"
        mouseStrength={0.9}
        pulseOnClick
        intro
      />
    </div>
  );
}
