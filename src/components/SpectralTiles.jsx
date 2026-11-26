import { useEffect, useMemo, useRef } from 'react';

/**
 * Spectral Tiles — local, dependency-free implementation of the React Bits Pro
 * component ("frosted glass tiles lit from below by drifting light").
 *
 * The official registry (`@reactbits-starter/spectral-tiles-tw`) requires a
 * REACTBITS_LICENSE_KEY, so this reproduces the effect with the project's own
 * design tokens: frosted tiles, an ambient under-light that drifts, and a
 * pointer spotlight that lights each tile from underneath.
 */

const PALETTES = {
  current: ['139 92 246', '167 139 250', '34 211 238', '192 132 252', '96 165 250'],
  archive: ['240 201 135', '224 169 92', '245 224 176', '201 145 90', '232 195 122'],
};

export default function SpectralTiles({
  tone = 'current',
  columns = 9,
  rows = 6,
  className = '',
  interactive = true,
}) {
  const rootRef = useRef(null);
  const gridRef = useRef(null);
  const frameRef = useRef(0);
  const tilesRef = useRef([]);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  const tiles = useMemo(() => {
    const palette = PALETTES[tone] ?? PALETTES.current;
    return Array.from({ length: columns * rows }, (_, index) => ({
      index,
      hue: palette[index % columns % palette.length],
    }));
  }, [columns, rows, tone]);

  // Cache tile geometry so the pointer loop only does arithmetic.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !interactive) return undefined;

    const measure = () => {
      tilesRef.current = Array.from(grid.children).map((tile) => {
        const rect = tile.getBoundingClientRect();
        return {
          el: tile,
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        };
      });
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.cancelAnimationFrame(frameRef.current);
    };
  }, [interactive, columns, rows]);

  // Pointer spotlight: each tile is lit from the point nearest the cursor.
  useEffect(() => {
    if (!interactive) return undefined;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    const paint = () => {
      frameRef.current = 0;
      const { x, y, active } = pointerRef.current;
      const radius = Math.max(180, Math.min(window.innerWidth, window.innerHeight) * 0.24);

      tilesRef.current.forEach((tile) => {
        const centerX = tile.left + tile.width / 2;
        const centerY = tile.top + tile.height / 2;
        const distance = Math.hypot(centerX - x, centerY - y);
        const raw = active ? Math.max(0, 1 - distance / radius) : 0;
        const glow = Math.pow(raw, 1.55);

        tile.el.style.setProperty('--glow', glow.toFixed(3));
        tile.el.style.setProperty(
          '--gx',
          `${(((x - tile.left) / Math.max(tile.width, 1)) * 100).toFixed(1)}%`
        );
        tile.el.style.setProperty(
          '--gy',
          `${(((y - tile.top) / Math.max(tile.height, 1)) * 100).toFixed(1)}%`
        );
      });
    };

    const schedule = () => {
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(paint);
    };

    const onMove = (event) => {
      pointerRef.current = { x: event.clientX, y: event.clientY, active: true };
      schedule();
    };

    const onLeave = () => {
      pointerRef.current.active = false;
      schedule();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.cancelAnimationFrame(frameRef.current);
    };
  }, [interactive]);

  return (
    <div
      ref={rootRef}
      className={`spectral spectral--${tone} ${className}`.trim()}
      aria-hidden="true"
    >
      <span className="spectral__lamp" />
      <div className="spectral__grid" ref={gridRef} style={{ '--cols': columns }}>
        {tiles.map((tile) => (
          <span
            className="spectral__tile"
            key={tile.index}
            style={{ '--i': tile.index, '--tile': tile.hue }}
          />
        ))}
      </div>
      <span className="spectral__sheen" />
    </div>
  );
}
