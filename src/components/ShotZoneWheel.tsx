import React from 'react';
import { SHOT_ZONES } from '../engine/formats';
import { ShotZone } from '../engine/types';

interface ShotZoneWheelProps {
  value: ShotZone | null;
  onChange: (zone: ShotZone | null) => void;
}

export const ShotZoneWheel: React.FC<ShotZoneWheelProps> = ({ value, onChange }) => {
  const cx = 110;
  const cy = 110;
  const rOuter = 82;
  const rPitch = 18;

  return (
    <div className="flex items-center gap-4">
      <svg
        viewBox="0 0 220 220"
        className="w-40 h-40 shrink-0 select-none"
        role="img"
        aria-label="Cricket fielding shot zone selector"
      >
        <circle
          cx={cx}
          cy={cy}
          r={100}
          fill="#F4F6F9"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <circle
          cx={cx}
          cy={cy}
          r={56}
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <rect
          x={cx - 6}
          y={cy - rPitch}
          width={12}
          height={rPitch * 2}
          rx={2}
          fill="#E2E8F0"
          stroke="#184285"
          strokeWidth="1"
        />
        {value &&
          (() => {
            const z = SHOT_ZONES.find((item) => item.id === value);
            if (!z) return null;
            const rad = ((z.angleDeg - 90) * Math.PI) / 180;
            const tx = cx + Math.cos(rad) * rOuter;
            const ty = cy + Math.sin(rad) * rOuter;
            return (
              <line
                x1={cx}
                y1={cy - 10}
                x2={tx}
                y2={ty}
                stroke="#0095D9"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            );
          })()}
        {SHOT_ZONES.map((z) => {
          const rad = ((z.angleDeg - 90) * Math.PI) / 180;
          const x = cx + Math.cos(rad) * rOuter;
          const y = cy + Math.sin(rad) * rOuter;
          const active = value === z.id;
          return (
            <g
              key={z.id}
              onClick={() => onChange(active ? null : z.id)}
              className="cursor-pointer"
            >
              <circle
                cx={x}
                cy={y}
                r={active ? 15 : 13}
                fill={active ? '#184285' : '#FFFFFF'}
                stroke={active ? '#0095D9' : '#CBD5E1'}
                strokeWidth={active ? '1.5' : '1'}
              />
              <text
                x={x}
                y={y + 3.5}
                textAnchor="middle"
                className="font-mono text-[8px] font-semibold pointer-events-none"
                fill={active ? '#FFFFFF' : '#334155'}
              >
                {z.short}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="flex flex-col gap-1.5 min-w-0">
        <div className="text-xs font-semibold text-[#1E293B]">
          Shot Zone {value ? `· ${SHOT_ZONES.find((z) => z.id === value)?.label}` : '· Optional'}
        </div>
        <p className="text-[11px] leading-relaxed text-[#64748B]">
          Click any fielding sector to attach a wagon-wheel coordinate to this delivery event.
        </p>
        {value && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="self-start text-[11px] font-semibold text-[#184285] underline hover:text-[#0095D9] cursor-pointer"
          >
            Clear zone
          </button>
        )}
      </div>
    </div>
  );
};
