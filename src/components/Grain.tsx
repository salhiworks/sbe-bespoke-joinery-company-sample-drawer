// The drawn samples. Each material's grain is drawn once, as an SVG <symbol>
// (GrainDefs), and every sample of it <use>s that drawing; its colours come in
// as CSS custom properties (--g-ground, --g-early, --g-late, --g-edge,
// --g-fleck, --g-lines), so a finish or the passing years recolour a sample
// without redrawing it — and, registered with @property in the stylesheet,
// they change smoothly (never under reduced motion).
import type { CSSProperties } from 'react';
import { FACE, grainOf, lookOf, type FinishId, type Material, type PaintId } from '../site/library';

const EDGE = 16;

export function GrainDefs({ materials }: { materials: Material[] }) {
  return (
    <svg className="grain-defs" aria-hidden="true" focusable="false" width="0" height="0">
      <defs>
        {materials.map((m) => {
          const g = grainOf(m);
          return (
            <symbol key={m.id} id={`grain-${m.id}`} viewBox={`0 0 ${FACE.w} ${FACE.h}`}>
              <g style={{ opacity: 'var(--g-lines)' }} fill="none" strokeLinecap="round">
                {g.strokes.map((s, i) => (
                  <path key={i} d={s.d} strokeWidth={s.width} strokeOpacity={s.opacity} style={{ stroke: s.tone === 'late' ? 'var(--g-late)' : 'var(--g-early)' }} />
                ))}
                {g.flecks.map((f, i) => (
                  <ellipse key={`f${i}`} cx={f.x} cy={f.y} rx={f.rx} ry={f.ry} style={{ fill: 'var(--g-fleck)' }} opacity={0.7} />
                ))}
              </g>
            </symbol>
          );
        })}
      </defs>
    </svg>
  );
}

/** The colours of a sample as the custom properties its drawing reads. */
export function lookStyle(m: Material, finish: FinishId, paint: PaintId, aged: boolean): CSSProperties {
  const l = lookOf(m, finish, paint, aged);
  return {
    ['--g-ground' as string]: l.ground,
    ['--g-early' as string]: l.early,
    ['--g-late' as string]: l.late,
    ['--g-edge' as string]: l.edge,
    ['--g-fleck' as string]: l.fleck,
    ['--g-lines' as string]: String(l.grain),
  };
}

/**
 * One sample block seen from above: its face, and the front edge below it —
 * plywood shows its plies there. Decorative unless given a label.
 */
export function SampleBlock({ m, finish, paint, aged, label, className = '' }: { m: Material; finish: FinishId; paint: PaintId; aged: boolean; label?: string; className?: string }) {
  const plies = m.grain === 'ply' && finish !== 'painted';
  return (
    <svg
      className={`sample-block ${className}`.trim()}
      viewBox={`0 0 ${FACE.w} ${FACE.h + EDGE}`}
      style={lookStyle(m, finish, paint, aged)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width={FACE.w} height={FACE.h} style={{ fill: 'var(--g-ground)' }} />
      <use href={`#grain-${m.id}`} width={FACE.w} height={FACE.h} />
      <rect y={FACE.h} width={FACE.w} height={EDGE} style={{ fill: 'var(--g-edge)' }} />
      {plies
        ? [2, 5, 8, 11, 14].map((y) => <rect key={y} y={FACE.h + y} width={FACE.w} height={1.3} style={{ fill: 'var(--g-late)' }} opacity={0.75} />)
        : null}
      <rect width={FACE.w} height={FACE.h} fill="none" stroke="#000" strokeOpacity={0.08} />
    </svg>
  );
}
