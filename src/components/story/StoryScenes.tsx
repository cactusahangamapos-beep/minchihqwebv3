/* Animated SVG scenes for the How It Works story page */

interface SceneProps {
  /** unique suffix so gradient ids never collide between instances */
  uid: string;
}

export function HeroWorld({ uid }: SceneProps) {
  const G = `hero-grad-${uid}`;
  const stars = [
    [40, 30, 1.4], [120, 80, 1], [220, 24, 1.6], [330, 66, 1], [420, 34, 1.3],
    [520, 90, 1.5], [600, 40, 1], [80, 170, 1.2], [580, 190, 1.4], [640, 150, 1],
    [160, 140, 1], [480, 150, 1.1],
  ] as const;
  const owners = [
    { x: 90, y: 130, label: 'Europe' },
    { x: 550, y: 110, label: 'USA' },
    { x: 560, y: 320, label: 'Sri Lanka' },
  ];
  const paths = [
    'M118 138 C 210 170, 250 205, 296 232',
    'M522 122 C 450 150, 405 195, 346 226',
    'M532 300 C 470 288, 410 250, 350 240',
  ];
  return (
    <svg viewBox="0 0 660 380" className="w-full" fill="none" role="img" aria-label="Three owners across the world connect to their businesses in Sri Lanka through Minchi">
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>

      {/* twinkling stars */}
      {stars.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="white" opacity="0.5" className="animate-pulse-soft" style={{ animationDelay: `${i * 0.45}s` }} />
      ))}

      {/* rotating globe arcs */}
      <g style={{ transformOrigin: '325px 235px' }} className="animate-spin-slower">
        <path d="M 472 148 A 165 165 0 0 0 195 105" stroke={`url(#${G})`} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        <path d="M 175 330 A 165 165 0 0 0 452 340" stroke={`url(#${G})`} strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      </g>
      <circle cx="325" cy="235" r="165" stroke="white" strokeOpacity="0.08" strokeWidth="1" />
      <circle cx="325" cy="235" r="120" stroke="white" strokeOpacity="0.05" strokeWidth="1" />

      {/* owner nodes */}
      {owners.map((o, i) => (
        <g key={o.label} transform={`translate(${o.x}, ${o.y})`}>
          <g className="animate-float-slow" style={{ animationDelay: `${i * 1.2}s` }}>
            <circle r="30" fill="#1F2240" stroke="white" strokeOpacity="0.15" strokeWidth="1.25" />
            <circle r="30" fill={`url(#${G})`} opacity="0.08" />
            <circle r="5" fill={`url(#${G})`} />
            <circle r="5" fill="none" stroke={`url(#${G})`} opacity="0.5">
              <animate attributeName="r" values="5;14" dur="2.4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0" dur="2.4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
            </circle>
            <text textAnchor="middle" y="48" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.12em', fontFamily: 'Inter' }}>{o.label.toUpperCase()}</text>
          </g>
        </g>
      ))}

      {/* converging comets */}
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} stroke="white" strokeOpacity="0.08" strokeWidth="1.25" fill="none" />
          <path d={d} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="12 200" className="animate-flow-comet" style={{ animationDelay: `${i * 1.3}s` }} fill="none" />
        </g>
      ))}

      {/* centre hub */}
      <circle cx="325" cy="235" r="56" fill="#0B0C1A" stroke="white" strokeOpacity="0.12" strokeWidth="1.25" />
      <circle cx="325" cy="235" r="66" fill="none" stroke={`url(#${G})`} strokeWidth="1.5" opacity="0.5" className="animate-pulse-soft" />
      <image href="/Minchi_Logo.png" x="310" y="207" width="30" height="30" preserveAspectRatio="xMidYMid meet" />
      <text x="325" y="258" textAnchor="middle" fill="white" style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.18em', fontFamily: 'Plus Jakarta Sans' }}>MINCHI HQ</text>
    </svg>
  );
}

/* The mess before Minchi — scattered papers, late reports, missed calls */
export function ChaosScene({ uid }: SceneProps) {
  const G = `chaos-grad-${uid}`;
  const papers = [
    { x: 30, y: 40, r: -14 }, { x: 110, y: 24, r: 9 }, { x: 70, y: 120, r: -6 },
    { x: 170, y: 90, r: 16 }, { x: 240, y: 34, r: -10 }, { x: 200, y: 140, r: 5 },
    { x: 300, y: 110, r: -18 }, { x: 330, y: 40, r: 12 },
  ];
  return (
    <svg viewBox="0 0 420 200" className="w-full" fill="none" role="img" aria-label="Scattered receipts, photos and spreadsheets piling up">
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      {papers.map((p, i) => (
        <g key={i} transform={`translate(${p.x}, ${p.y}) rotate(${p.r})`} className="animate-float-slow" style={{ animationDelay: `${i * 0.5}s` }}>
          <rect width="52" height="38" rx="5" fill="#15162A" fillOpacity="0.06" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1" />
          <rect x="7" y="8" width="38" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.15" />
          <rect x="7" y="16" width="26" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.1" />
          <rect x="7" y="24" width="32" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.08" />
        </g>
      ))}
      <g className="animate-float-medium">
        <rect x="150" y="160" width="120" height="26" rx="13" fill={`url(#${G})`} opacity="0.12" />
        <text x="166" y="177" fill="#2E3454" style={{ fontSize: '10px', fontWeight: 600, fontFamily: 'Inter' }}>“Where is that bill?”</text>
      </g>
      <g className="animate-float-slow" style={{ animationDelay: '1.4s' }}>
        <circle cx="376" cy="150" r="18" fill="#15162A" fillOpacity="0.05" />
        <circle cx="376" cy="150" r="10" fill="none" stroke="#15162A" strokeOpacity="0.25" strokeWidth="1.5" />
        <path d="M376 144 L 376 150 L 381 153" stroke="#15162A" strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* One animated scene per story chapter */
export function ChapterScene({ uid, index }: SceneProps & { index: number }) {
  const G = `ch-grad-${uid}`;
  const defs = (
    <defs>
      <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FF5C1A" />
        <stop offset="100%" stopColor="#FFCB01" />
      </linearGradient>
    </defs>
  );
  const scenes = [
    // 01 — The first meeting: three owners around one table
    <g key="s0">
      {[[70, 70], [200, 42], [330, 70]].map(([x, y], i) => (
        <g key={i} className="animate-float-slow" style={{ animationDelay: `${i * 0.9}s` }}>
          <circle cx={x} cy={y} r="24" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
          <circle cx={x} cy={y - 5} r="7" fill={`url(#${G})`} opacity="0.7" />
          <path d={`M ${x - 11} ${y + 12} a 11 11 0 0 1 22 0`} fill={`url(#${G})`} opacity="0.45" />
        </g>
      ))}
      <ellipse cx="200" cy="150" rx="120" ry="26" fill="#15162A" fillOpacity="0.05" />
      <circle cx="200" cy="148" r="22" fill="#15162A" />
      <image href="/Minchi_Logo.png" x="189" y="137" width="22" height="22" preserveAspectRatio="xMidYMid meet" />
      <text x="200" y="185" textAnchor="middle" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', fontFamily: 'Inter' }}>ONE TABLE — DAY ONE</text>
    </g>,
    // 02 — Everything flows in: tills, bookings, sales streaming to HQ
    <g key="s1">
      {['Cafe till', 'Bookings', 'Boutique'].map((label, i) => (
        <g key={label}>
          <rect x="26" y={28 + i * 56} width="104" height="34" rx="12" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
          <text x="42" y={49 + i * 56} fill="#4A5079" style={{ fontSize: '10.5px', fontWeight: 600, fontFamily: 'Inter' }}>{label}</text>
          <path d={`M130 ${45 + i * 56} C 170 ${45 + i * 56}, 170 106, 216 106`} stroke="#15162A" strokeOpacity="0.08" strokeWidth="1.25" fill="none" />
          <path d={`M130 ${45 + i * 56} C 170 ${45 + i * 56}, 170 106, 216 106`} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="10 90" className="animate-flow-comet" style={{ animationDelay: `${i * 1.1}s` }} fill="none" />
        </g>
      ))}
      <circle cx="240" cy="106" r="26" fill="#15162A" />
      <image href="/Minchi_Logo.png" x="229" y="95" width="22" height="22" preserveAspectRatio="xMidYMid meet" />
      <text x="282" y="110" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 700, fontFamily: 'Inter' }}>within seconds</text>
    </g>,
    // 03 — The invisible team: messy pile becoming neat, verified rows
    <g key="s2">
      {[[36, 50], [66, 96], [100, 38], [88, 130], [136, 92]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill="#15162A" fillOpacity="0.16" className="animate-pulse-soft" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      <text x="42" y="180" fill="#6B7299" style={{ fontSize: '10px', fontWeight: 600, fontFamily: 'Inter' }}>everything that arrives…</text>
      <path d="M170 100 C 205 100, 205 100, 236 100" stroke={`url(#${G})`} strokeWidth="2.5" strokeDasharray="8 60" className="animate-flow-comet" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="252" y={34 + i * 26} width="120" height="16" rx="8" fill={`url(#${G})`} opacity={0.7 - i * 0.13} />
          <circle cx="264" cy={42 + i * 26} r="4" fill="white" opacity="0.9" />
        </g>
      ))}
      <text x="252" y="150" fill="#6B7299" style={{ fontSize: '10px', fontWeight: 600, fontFamily: 'Inter' }}>…organised for them</text>
    </g>,
    // 04 — One clear picture: live dashboard with rising bars
    <g key="s3">
      <rect x="60" y="18" width="300" height="160" rx="16" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <rect x="60" y="18" width="300" height="26" rx="16" fill="#15162A" fillOpacity="0.04" />
      <circle cx="80" cy="31" r="3.5" fill="#FF5C1A" />
      <circle cx="92" cy="31" r="3.5" fill="#FFCB01" />
      <text x="108" y="35" fill="#6B7299" style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', fontFamily: 'Inter' }}>THIS MONTH — ALL 12 BUSINESSES</text>
      {[46, 68, 56, 88, 72, 104, 92].map((h, i) => (
        <rect key={i} x={92 + i * 38} y={156 - h} width="18" height={h} rx="5" fill={i === 6 ? `url(#${G})` : '#15162A'} fillOpacity={i === 6 ? 1 : 0.12}>
          <animate attributeName="height" values={`${h * 0.7};${h};${h * 0.7}`} dur="3.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
          <animate attributeName="y" values={`${156 - h * 0.7};${156 - h};${156 - h * 0.7}`} dur="3.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </rect>
      ))}
      <text x="248" y="66" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 600, fontFamily: 'Inter' }}>same truth, three time zones</text>
    </g>,
    // 05 — The professionals arrive: advisor walking through organised records
    <g key="s4">
      <circle cx="86" cy="96" r="34" fill={`url(#${G})`} opacity="0.14" />
      <circle cx="86" cy="86" r="12" fill={`url(#${G})`} />
      <path d="M62 122 a 24 24 0 0 1 48 0" fill={`url(#${G})`} opacity="0.55" />
      <text x="86" y="156" textAnchor="middle" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 600, fontFamily: 'Inter' }}>Your accountant</text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="170" y={34 + i * 36} width={160 - i * 28} height="16" rx="8" fill="#15162A" fillOpacity="0.07" className="animate-pulse-soft" style={{ animationDelay: `${i * 0.6}s` }} />
          <path d={`M150 ${42 + i * 36} L 168 ${42 + i * 36}`} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="6 30" className="animate-flow-comet" style={{ animationDelay: `${i * 0.5}s` }} />
        </g>
      ))}
      <text x="170" y="152" fill="#6B7299" style={{ fontSize: '10px', fontWeight: 600, fontFamily: 'Inter' }}>already knows the records</text>
    </g>,
    // 06 — They ask, Minchi answers: chat exchange
    <g key="s5">
      <rect x="34" y="30" width="196" height="34" rx="17" fill="#15162A" fillOpacity="0.06" />
      <text x="54" y="51" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 600, fontFamily: 'Inter' }}>“How did the surf camp do?”</text>
      <rect x="130" y="86" width="240" height="34" rx="17" fill={`url(#${G})`} opacity="0.13" />
      <text x="150" y="107" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 700, fontFamily: 'Inter' }}>Up 14% — best season yet.</text>
      <path d="M130 64 C 220 70, 240 78, 268 84" stroke={`url(#${G})`} strokeWidth="1.75" strokeDasharray="8 60" className="animate-flow-comet" fill="none" />
      {[
        [120, 150, 'Which cafe grew fastest?'],
        [200, 178, 'What sells best in June?'],
      ].map(([x, y, label], i) => (
        <text key={i} x={x as number} y={y as number} fill="#9BA1BA" style={{ fontSize: '9.5px', fontWeight: 500, fontFamily: 'Inter', fontStyle: 'italic' }}>{label}</text>
      ))}
    </g>,
    // 07 — The world connects: external systems joining headquarters
    <g key="s6">
      <rect x="26" y="30" width="110" height="32" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <rect x="26" y="140" width="110" height="32" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <text x="42" y="50" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 600, fontFamily: 'Inter' }}>External app</text>
      <text x="42" y="160" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 600, fontFamily: 'Inter' }}>Business system</text>
      <path d="M136 46 C 168 46, 168 100, 194 100" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1.25" fill="none" />
      <path d="M136 156 C 168 156, 168 108, 194 100" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1.25" fill="none" />
      <path d="M136 46 C 168 46, 168 100, 194 100" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="8 70" className="animate-flow-comet" fill="none" />
      <path d="M136 156 C 168 156, 168 108, 194 100" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="8 70" className="animate-flow-comet" style={{ animationDelay: '0.9s' }} fill="none" />
      <circle cx="216" cy="100" r="26" fill="#15162A" />
      <image href="/Minchi_Logo.png" x="205" y="89" width="22" height="22" preserveAspectRatio="xMidYMid meet" />
      <path d="M242 100 L 274 100" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="8 60" className="animate-flow-comet" style={{ animationDelay: '1.3s' }} />
      <rect x="274" y="74" width="112" height="52" rx="14" fill={`url(#${G})`} opacity="0.12" />
      <text x="330" y="96" textAnchor="middle" fill="#2E3454" style={{ fontSize: '10.5px', fontWeight: 700, fontFamily: 'Inter' }}>MinchiHQ</text>
      <text x="330" y="112" textAnchor="middle" fill="#4A5079" style={{ fontSize: '9px', fontWeight: 500, fontFamily: 'Inter' }}>one headquarters</text>
    </g>,
  ];
  return (
    <svg viewBox="0 0 420 200" className="w-full" fill="none" role="img" aria-hidden>
      {defs}
      {scenes[index % scenes.length]}
    </svg>
  );
}
