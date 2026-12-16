import React, { useState } from 'react';
import { HERO_ARTWORK_PATH } from '../data/verifiedStudy';
import { ScrollParallax } from './MotionPrimitives';

type HighlightGroup = 'all' | 'core' | 'lower' | 'migrated';

interface HeroArtworkProps {
  motionEnabled: boolean;
}

// Deterministic non-overlapping schematic coordinates representing the 31 paired districts
// (9 core service districts in aqua, 22 lower-activity districts in violet/indigo, 5 migrated arcs)
const CORE_NODES = [
  { id: 'HYD', label: 'Hyderabad (Core Hub)', x: 250, y: 158, r: 13, isHyderabad: true },
  { id: 'C2', label: 'Core District 2', x: 185, y: 120, r: 6.5 },
  { id: 'C3', label: 'Core District 3', x: 312, y: 118, r: 6.5 },
  { id: 'C4', label: 'Core District 4', x: 324, y: 196, r: 6.5 },
  { id: 'C5', label: 'Core District 5', x: 178, y: 202, r: 6.5 },
  { id: 'C6', label: 'Core District 6', x: 248, y: 92, r: 6.5 },
  { id: 'C7', label: 'Core District 7', x: 258, y: 224, r: 6.5 },
  { id: 'C8', label: 'Core District 8', x: 138, y: 156, r: 6 },
  { id: 'C9', label: 'Core District 9', x: 362, y: 155, r: 6 },
];

const LOWER_NODES = [
  { id: 'L1', x: 64, y: 66 },
  { id: 'L2', x: 112, y: 52 },
  { id: 'L3', x: 174, y: 48 },
  { id: 'L4', x: 246, y: 42 },
  { id: 'L5', x: 326, y: 52 },
  { id: 'L6', x: 398, y: 62 },
  { id: 'L7', x: 444, y: 98 },
  { id: 'L8', x: 452, y: 156 },
  { id: 'L9', x: 438, y: 214 },
  { id: 'L10', x: 392, y: 254 },
  { id: 'L11', x: 324, y: 268 },
  { id: 'L12', x: 248, y: 274 },
  { id: 'L13', x: 176, y: 264 },
  { id: 'L14', x: 108, y: 252 },
  { id: 'L15', x: 62, y: 214 },
  { id: 'L16', x: 52, y: 156 },
  { id: 'L17', x: 66, y: 108 },
  { id: 'L18', x: 118, y: 102 },
  { id: 'L19', x: 386, y: 106 },
  { id: 'L20', x: 392, y: 204 },
  { id: 'L21', x: 116, y: 208 },
  { id: 'L22', x: 416, y: 146 },
];

const MIGRATION_ARCS = [
  'M 118 102 Q 152 104 185 120',
  'M 386 106 Q 354 106 312 118',
  'M 392 204 Q 358 206 324 196',
  'M 116 208 Q 146 212 178 202',
  'M 248 42 Q 252 68 248 92',
];

export const HeroArtwork: React.FC<HeroArtworkProps> = ({ motionEnabled }) => {
  const [imageError, setImageError] = useState(false);
  const [activeGroup, setActiveGroup] = useState<HighlightGroup>('all');

  const groupLabels: { id: HighlightGroup; label: string }[] = [
    { id: 'all', label: 'All 31 Districts' },
    { id: 'core', label: '9 Core Service' },
    { id: 'lower', label: '22 Lower-Activity' },
    { id: 'migrated', label: '5 Migrated' },
  ];

  const coreOpacity = activeGroup === 'all' || activeGroup === 'core' ? 1 : 0.25;
  const lowerOpacity = activeGroup === 'all' || activeGroup === 'lower' ? 0.95 : 0.22;
  const migratedOpacity = activeGroup === 'all' || activeGroup === 'migrated' ? 1 : 0.16;

  return (
    <div className="relative flex flex-col justify-between h-full rounded-2xl border border-indigo-400/20 bg-[#0B1126] overflow-hidden shadow-2xl shadow-indigo-950/50">
      {/* Generated Editorial Topology Backdrop with resilient fallback + scroll parallax */}
      <div className="relative flex-1 min-h-[290px] sm:min-h-[340px] w-full overflow-hidden">
        <ScrollParallax
          motionEnabled={motionEnabled}
          speedPx={14}
          className="absolute -inset-4 pointer-events-none"
        >
          {!imageError ? (
            <img
              src={HERO_ARTWORK_PATH}
              alt="Abstract geometric network artwork illustrating Telangana's 31 paired district health clusters converging on Hyderabad"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover opacity-55 scale-105"
            />
          ) : (
            <div
              aria-hidden="true"
              className="h-full w-full bg-[radial-gradient(circle_at_50%_45%,rgba(45,212,191,0.22),rgba(167,139,250,0.12)_45%,rgba(7,11,26,0.95)_80%)]"
            />
          )}
        </ScrollParallax>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1126] via-[#0B1126]/35 to-[#070B1A]/60"
        />

        {/* Interactive Schematic Cluster Topology Overlay with subtle depth counter-parallax */}
        <ScrollParallax motionEnabled={motionEnabled} speedPx={-8} className="relative z-10 h-full">
          <svg
            viewBox="0 0 500 315"
            className={`w-full h-full ${motionEnabled ? 'animate-float-slow' : ''}`}
            role="img"
            aria-label="Schematic network of 31 paired Telangana districts: 9 core service districts anchored by Hyderabad, 22 lower-activity districts, and 5 migration arcs"
          >
          <defs>
            <radialGradient id="hydGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle outer coordinate rings */}
          <circle
            cx="250"
            cy="158"
            r="128"
            fill="none"
            stroke="rgba(148,163,184,0.14)"
            strokeDasharray="3 5"
          />
          <circle
            cx="250"
            cy="158"
            r="78"
            fill="none"
            stroke="rgba(45,212,191,0.24)"
            strokeWidth="1"
          />

          {/* Spoke links from lower nodes to core hub */}
          <g opacity={lowerOpacity * 0.4}>
            {LOWER_NODES.map((node, i) => {
              const target = CORE_NODES[i % CORE_NODES.length];
              return (
                <line
                  key={`link-${node.id}`}
                  x1={node.x}
                  y1={node.y}
                  x2={target.x}
                  y2={target.y}
                  stroke="#818CF8"
                  strokeWidth="0.9"
                />
              );
            })}
          </g>

          {/* 5 Migration transition arcs (FY2019-20 -> FY2020-21) */}
          <g opacity={migratedOpacity} className="transition-opacity duration-200">
            {MIGRATION_ARCS.map((d, idx) => (
              <path
                key={`arc-${idx}`}
                d={d}
                fill="none"
                stroke="#FB7185"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeDasharray="5 5"
                className={motionEnabled ? 'animate-dash-flow' : ''}
              />
            ))}
          </g>

          {/* 22 Lower-activity nodes */}
          <g opacity={lowerOpacity} className="transition-opacity duration-200">
            {LOWER_NODES.map((node) => (
              <circle
                key={node.id}
                cx={node.x}
                cy={node.y}
                r="4.5"
                fill="#A78BFA"
                stroke="#0B1126"
                strokeWidth="1.5"
              />
            ))}
          </g>

          {/* 9 Core service nodes */}
          <g opacity={coreOpacity} className="transition-opacity duration-200">
            <circle cx="250" cy="158" r="36" fill="url(#hydGlow)" />
            {CORE_NODES.map((node) => (
              <g key={node.id}>
                {node.isHyderabad && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="20"
                    fill="none"
                    stroke="#A3E635"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r}
                  fill={node.isHyderabad ? '#2DD4BF' : '#38BDF8'}
                  stroke="#070B1A"
                  strokeWidth="2"
                />
              </g>
            ))}
          </g>

          {/* Minimal readable focal callout inside SVG */}
          <g transform="translate(268, 146)">
            <rect
              x="0"
              y="-12"
              width="124"
              height="36"
              rx="6"
              fill="rgba(7,11,26,0.88)"
              stroke="rgba(45,212,191,0.45)"
              strokeWidth="1"
            />
            <text
              x="10"
              y="3"
              fill="#F8FAFC"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Hyderabad Hub
            </text>
            <text
              x="10"
              y="17"
              fill="#2DD4BF"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              4.95M OPD · FY20–21*
            </text>
          </g>
          </svg>
        </ScrollParallax>
      </div>

      {/* Interactive Cluster Topology Filter Strip */}
      <div className="relative z-10 border-t border-indigo-400/15 bg-[#0B1126]/95 px-4 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-300">
            <span className="font-medium text-white">K-means (K = 2) Topology</span>
            <span className="mx-1.5 text-slate-500" aria-hidden="true">·</span>
            <span className="text-slate-400">Schematic view (*Provisional)</span>
          </div>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#070B1A] p-1 border border-slate-800">
            {groupLabels.map((item) => {
              const isActive = activeGroup === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveGroup(item.id)}
                  aria-pressed={isActive}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 ${
                    isActive
                      ? 'bg-teal-400/15 text-teal-200 border border-teal-400/30'
                      : 'text-slate-400 hover:text-slate-100 border border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
