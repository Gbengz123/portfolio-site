"use client";

import { stages } from "@/content/stages";
import { useRailProgress } from "./rail/useRailProgress";

const NODE_Y = [64, 176, 290, 404, 520];

/**
 * The Refactor Rail: one bespoke interaction built against the engine's
 * scroll position rather than a second scroll controller. A small technical
 * drawing of the codebase the story describes refactors itself as the
 * journey is read. Layers accumulate; they never reset.
 */
function opacityFor(layer: number, t: number) {
  if (t <= 0) return layer === 1 ? 1 : 0;
  const k = Math.min(5, Math.max(1, Math.ceil(t - 1e-6)));
  const f = Math.min(1, Math.max(0, t - (k - 1)));
  if (layer > k) return 0;
  if (layer === k) return 0.3 + 0.7 * Math.min(1, f * 2.2);
  return Math.max(0.18, 1 - f);
}

function Markup() {
  return (
    <g>
      {Array.from({ length: 15 }, (_, i) => {
        const y = 72 + i * 31;
        const x = 11 + (i % 3) * 2;
        const len = 6 + (i % 4) * 3;
        return <line key={i} x1={x} y1={y} x2={x + len} y2={y} />;
      })}
    </g>
  );
}

function Components() {
  return (
    <g>
      {Array.from({ length: 5 }, (_, c) => {
        const top = 76 + c * 100;
        return (
          <g key={c}>
            <path d={`M13 ${top} h-4 v50 h4`} />
            <line x1={15} y1={top + 8} x2={32} y2={top + 8} />
            <line x1={15} y1={top + 25} x2={28} y2={top + 25} />
            <line x1={15} y1={top + 42} x2={34} y2={top + 42} />
          </g>
        );
      })}
    </g>
  );
}

function Types() {
  return (
    <g>
      <path d="M41 76 v448" strokeDasharray="2 5" />
      {Array.from({ length: 5 }, (_, c) => {
        const y = 100 + c * 100;
        return (
          <g key={c}>
            <line x1={31} y1={y} x2={38} y2={y} />
            <rect x={36} y={y - 2} width={4} height={4} />
          </g>
        );
      })}
      <rect x={9} y={68} width={34} height={464} strokeDasharray="4 6" />
    </g>
  );
}

function Lanes() {
  return (
    <g>
      <path d="M14 76 v448" />
      <path d="M36 76 v448" />
      {Array.from({ length: 5 }, (_, i) => {
        const y = 112 + i * 92;
        const right = i % 2 === 0;
        const d = right
          ? `M14 ${y} C 20 ${y - 12} 30 ${y - 12} 36 ${y}`
          : `M36 ${y} C 30 ${y - 12} 20 ${y - 12} 14 ${y}`;
        return (
          <g key={i}>
            <path d={d} />
            <circle cx={right ? 36 : 14} cy={y} r={1.8} className="rail__node" />
          </g>
        );
      })}
    </g>
  );
}

function System() {
  return (
    <g>
      <rect x={10} y={72} width={30} height={456} rx={2} />
      <line x1={10} y1={112} x2={40} y2={112} />
      <line x1={10} y1={488} x2={40} y2={488} />
      {Array.from({ length: 3 }, (_, i) => (
        <line key={`r${i}`} x1={14} y1={84 + i * 9} x2={26 + i * 4} y2={84 + i * 9} />
      ))}
      {Array.from({ length: 3 }, (_, i) => (
        <rect key={`s${i}`} x={14} y={498 + i * 9} width={14 + i * 5} height={4} />
      ))}
      <path d="M25 112 v376" />
      <circle cx={25} cy={260} r={2.2} className="rail__node" />
      <circle cx={25} cy={360} r={2.2} className="rail__node" />
    </g>
  );
}

function Drawing({ t }: { t: number }) {
  const layers = [Markup, Components, Types, Lanes, System];
  return (
    <svg
      className="rail__svg"
      viewBox="0 0 46 600"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      {layers.map((Layer, idx) => (
        <g key={idx} style={{ opacity: opacityFor(idx + 1, t) }}>
          <Layer />
        </g>
      ))}
    </svg>
  );
}

function Spine({ t, active }: { t: number; active: number }) {
  const p = Math.min(1, Math.max(0, t / 5));
  const height = 40 + p * 500;
  return (
    <svg
      className="rail__spine"
      viewBox="0 0 46 600"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path d="M3 40 v520" className="rail__spineBase" />
      <path d={`M3 40 v${height.toFixed(1)}`} className="rail__spineFill" />
      {NODE_Y.map((y, i) => (
        <circle
          key={y}
          cx={3}
          cy={y}
          r={i + 1 === active ? 3.4 : 2}
          className={i + 1 <= active ? "rail__spineNode rail__spineNode--on" : "rail__spineNode"}
        />
      ))}
    </svg>
  );
}

export function Rail() {
  const { t, stage } = useRailProgress();

  return (
    <nav className="rail" aria-label="Engineering journey stages">
      <span className="rail__count mono">{String(stage).padStart(2, "0")}/05</span>
      <div className="rail__plate">
        <Spine t={t} active={stage} />
        <Drawing t={t} />
      </div>
      <ul className="rail__links">
        {stages.map((s, i) => (
          <li key={s.id}>
            <a
              href={s.id <= 2 ? `#stage-${s.id}` : "#featured"}
              className="rail__link"
              style={{ top: `${(NODE_Y[i] / 600) * 100}%` }}
              aria-current={i + 1 === stage ? "true" : undefined}
            >
              <span className="rail__dot" />
              <span className="rail__label">{s.short}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function MobileRail() {
  const { t, stage } = useRailProgress();

  return (
    <nav className="trail" aria-label="Engineering journey stages">
      <div className="trail__bar" aria-hidden="true">
        <span
          className="trail__fill"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0.04, t / 5))})` }}
        />
        {stages.map((s, i) => (
          <span
            key={s.id}
            className={i + 1 <= stage ? "trail__tick trail__tick--on" : "trail__tick"}
            style={{ left: `${(i / 4) * 100}%` }}
          />
        ))}
      </div>
      <ol className="trail__links">
        {stages.map((s, i) => (
          <li key={s.id}>
            <a
              href={s.id <= 2 ? `#stage-${s.id}` : "#featured"}
              className="trail__link mono"
              aria-current={i + 1 === stage ? "true" : undefined}
            >
              {s.id}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
