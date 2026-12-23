// Vibrant, full-bleed Poki-style illustrated cover artwork for every Noel Arcade tile.
// Designed to read cleanly at both compact tile sizes and large hero spotlight cards.

export default function CardArt({ id }) {
  switch (id) {
    case 'gift-catcher':
      return (
        <svg className="artwork" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="gc-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#162d59" />
              <stop offset="55%" stopColor="#27508e" />
              <stop offset="100%" stopColor="#58a4c9" />
            </linearGradient>
            <radialGradient id="gc-moon" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff8d6" />
              <stop offset="65%" stopColor="#ffe184" />
              <stop offset="100%" stopColor="#ffe184" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="gc-hill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f2f7fb" />
              <stop offset="100%" stopColor="#cfe3f0" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#gc-sky)" />
          <circle cx="318" cy="60" r="68" fill="url(#gc-moon)" opacity="0.45" />
          <circle cx="318" cy="60" r="28" fill="#fff4c4" />
          {/* Twinkling stars */}
          <g fill="#fff9dc">
            <circle cx="62" cy="40" r="3" opacity="0.95" />
            <circle cx="118" cy="24" r="2" opacity="0.7" />
            <circle cx="188" cy="36" r="2.5" opacity="0.85" />
            <circle cx="256" cy="28" r="2" opacity="0.75" />
            <circle cx="366" cy="112" r="2.5" opacity="0.7" />
            <circle cx="42" cy="96" r="2" opacity="0.65" />
          </g>
          {/* Distant pines */}
          <path d="M0 198 Q95 162 210 192 T400 176 V260 H0 Z" fill="#1e496e" opacity="0.45" />
          <path d="M0 218 Q130 184 260 214 T400 198 V260 H0 Z" fill="url(#gc-hill)" />
          {/* Falling Gifts */}
          <g transform="translate(86,52) rotate(-14)">
            <rect width="48" height="48" rx="9" fill="#ef476f" />
            <rect x="19" width="10" height="48" fill="#ffd166" />
            <rect y="19" width="48" height="10" fill="#ffd166" />
            <circle cx="18" cy="-2" r="7" fill="#ffd166" />
            <circle cx="30" cy="-2" r="7" fill="#ffd166" />
          </g>
          <g transform="translate(226,48) rotate(16)">
            <rect width="42" height="42" rx="8" fill="#06d6a0" />
            <rect x="17" width="8" height="42" fill="#ffffff" />
            <rect y="17" width="42" height="8" fill="#ffffff" />
            <circle cx="16" cy="-2" r="6" fill="#ffffff" />
            <circle cx="26" cy="-2" r="6" fill="#ffffff" />
          </g>
          {/* Falling Gold Star */}
          <g transform="translate(174,104) scale(0.95)">
            <polygon points="0,-22 6,-7 22,-6 10,4 14,20 0,11 -14,20 -10,4 -22,-6 -6,-7" fill="#ffd166" stroke="#fff3c4" strokeWidth="2" />
          </g>
          {/* Motion trails */}
          <path d="M110 22 L106 46" stroke="#ffd166" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
          <path d="M250 18 L244 40" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
          {/* Hero Sleigh */}
          <g transform="translate(122,162)">
            <ellipse cx="78" cy="60" rx="76" ry="11" fill="#173452" opacity="0.22" />
            {/* Stacked gifts inside sleigh */}
            <rect x="26" y="4" width="26" height="26" rx="5" fill="#118ab2" />
            <rect x="36" y="4" width="6" height="26" fill="#fff" />
            <rect x="58" y="0" width="30" height="30" rx="5" fill="#ffd166" />
            <rect x="70" y="0" width="6" height="30" fill="#ef476f" />
            {/* Body */}
            <path d="M10 24 H116 Q136 24 142 6 L148 -4 H134 L126 10 Q122 16 112 16 H18 Z" fill="#e63946" />
            <path d="M10 24 H116 Q136 24 142 6 L148 -4 H134 L126 10 H18 Z" fill="#ef476f" />
            <rect x="14" y="24" width="98" height="20" rx="8" fill="#d62828" />
            {/* Gold runners */}
            <path d="M4 50 H128 Q152 50 156 30" stroke="#ffd166" strokeWidth="6" strokeLinecap="round" fill="none" />
            <line x1="36" y1="42" x2="36" y2="50" stroke="#f59e0b" strokeWidth="5" />
            <line x1="98" y1="42" x2="98" y2="50" stroke="#f59e0b" strokeWidth="5" />
          </g>
        </svg>
      );

    case 'rooftop-delivery':
      return (
        <svg className="artwork" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="rd-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0e3b5c" />
              <stop offset="60%" stopColor="#1b6b93" />
              <stop offset="100%" stopColor="#4fc0d0" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#rd-sky)" />
          {/* Moon */}
          <circle cx="88" cy="64" r="34" fill="#fff3c4" />
          <circle cx="102" cy="56" r="30" fill="#134b70" opacity="0.92" />
          {/* Clouds */}
          <g fill="#ffffff" opacity="0.18">
            <rect x="210" y="38" width="92" height="20" rx="10" />
            <rect x="260" y="28" width="56" height="20" rx="10" />
            <rect x="40" y="108" width="76" height="16" rx="8" />
          </g>
          {/* House 1 */}
          <rect x="16" y="152" width="128" height="110" fill="#1c3547" />
          <polygon points="4,154 80,108 156,154" fill="#f1f5f9" />
          <rect x="102" y="100" width="24" height="36" rx="3" fill="#b9382c" />
          <rect x="97" y="96" width="34" height="9" rx="4" fill="#ffffff" />
          <rect x="44" y="178" width="28" height="32" rx="5" fill="#ffd166" />
          <line x1="58" y1="178" x2="58" y2="210" stroke="#c27a1e" strokeWidth="2.5" />
          <line x1="44" y1="194" x2="72" y2="194" stroke="#c27a1e" strokeWidth="2.5" />
          {/* House 2 */}
          <rect x="180" y="168" width="136" height="94" fill="#233d4d" />
          <polygon points="168,170 248,124 328,170" fill="#e2e8f0" />
          <rect x="268" y="114" width="26" height="34" rx="3" fill="#c0392b" />
          <rect x="263" y="110" width="36" height="9" rx="4" fill="#ffffff" />
          <rect x="210" y="194" width="28" height="30" rx="5" fill="#ffd166" />
          <line x1="224" y1="194" x2="224" y2="224" stroke="#c27a1e" strokeWidth="2.5" />
          {/* House 3 */}
          <rect x="336" y="138" width="84" height="124" fill="#172a3a" />
          <polygon points="326,140 378,100 430,140" fill="#f8fafc" />
          {/* Glowing drop trail */}
          <path d="M98 48 Q194 26 276 80" stroke="#ffd166" strokeWidth="4" strokeDasharray="8 8" strokeLinecap="round" fill="none" />
          {/* Dropping parcel */}
          <g transform="translate(263,76) rotate(12)">
            <rect width="28" height="28" rx="6" fill="#ef476f" />
            <rect x="11" width="6" height="28" fill="#ffd166" />
            <rect y="11" width="28" height="6" fill="#ffd166" />
          </g>
          {/* Flying Santa dot */}
          <g transform="translate(150,40)">
            <ellipse cx="14" cy="14" rx="18" ry="8" fill="#ef476f" />
            <circle cx="14" cy="6" r="8" fill="#ffd166" />
          </g>
        </svg>
      );

    case 'emoji-quiz':
      return (
        <svg className="artwork" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="eq-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="55%" stopColor="#ea580c" />
              <stop offset="100%" stopColor="#c81e4b" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#eq-bg)" />
          <circle cx="340" cy="40" r="95" fill="#fde047" opacity="0.22" />
          <circle cx="52" cy="230" r="90" fill="#9f1239" opacity="0.32" />
          {/* Fanned quiz cards */}
          <g transform="translate(56,58) rotate(-11)">
            <rect width="124" height="156" rx="18" fill="#fff7ed" stroke="#fed7aa" strokeWidth="4" />
            <circle cx="62" cy="62" r="24" fill="#ef476f" />
            <rect x="28" y="106" width="68" height="10" rx="5" fill="#fdba74" />
            <rect x="40" y="124" width="44" height="8" rx="4" fill="#fed7aa" />
          </g>
          <g transform="translate(216,46) rotate(11)">
            <rect width="124" height="156" rx="18" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="4" />
            <polygon points="62,36 74,58 98,60 80,76 85,100 62,88 39,100 44,76 26,60 50,58" fill="#10b981" />
            <rect x="28" y="116" width="68" height="10" rx="5" fill="#a7f3d0" />
          </g>
          {/* Center Hero Question Card */}
          <g transform="translate(132,38)">
            <rect width="136" height="176" rx="22" fill="#ffffff" />
            <rect x="12" y="12" width="112" height="152" rx="14" fill="#fffbeb" stroke="#fcd34d" strokeWidth="3" />
            <text x="68" y="108" textAnchor="middle" fill="#ea580c" fontFamily="Fredoka, system-ui, sans-serif" fontSize="82" fontWeight="700">?</text>
            <circle cx="34" cy="34" r="7" fill="#ef476f" />
            <circle cx="102" cy="34" r="7" fill="#10b981" />
          </g>
          {/* Confetti sparkles */}
          <circle cx="48" cy="48" r="7" fill="#fef08a" />
          <circle cx="352" cy="204" r="9" fill="#fef08a" />
          <rect x="336" y="72" width="12" height="12" rx="3" fill="#ffffff" opacity="0.85" transform="rotate(25 342 78)" />
        </svg>
      );

    case 'tree-decorator':
      return (
        <svg className="artwork" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="td-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#065f46" />
              <stop offset="55%" stopColor="#059669" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#td-bg)" />
          <circle cx="200" cy="126" r="118" fill="#a7f3d0" opacity="0.18" />
          {/* Snow base */}
          <ellipse cx="200" cy="236" rx="135" ry="26" fill="#ecfdf5" opacity="0.92" />
          {/* Trunk */}
          <rect x="184" y="200" width="32" height="36" rx="6" fill="#7c4a2d" />
          {/* Pine tiers */}
          <polygon points="200,42 126,126 274,126" fill="#064e3b" />
          <polygon points="200,82 108,170 292,170" fill="#047857" />
          <polygon points="200,122 88,214 312,214" fill="#065f46" />
          {/* Garlands */}
          <path d="M148 112 Q200 132 252 112" stroke="#ffd166" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M126 156 Q200 182 274 156" stroke="#fde68a" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M108 196 Q200 222 292 196" stroke="#ffd166" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* Top Star */}
          <polygon points="200,14 209,34 232,36 214,50 220,72 200,60 180,72 186,50 168,36 191,34" fill="#ffd166" stroke="#fff7d6" strokeWidth="3" />
          {/* Glossy ornaments */}
          <g>
            <circle cx="176" cy="106" r="10" fill="#ef476f" />
            <circle cx="172" cy="102" r="3" fill="#fff" opacity="0.7" />
            <circle cx="226" cy="122" r="11" fill="#ffd166" />
            <circle cx="222" cy="118" r="3" fill="#fff" opacity="0.8" />
            <circle cx="152" cy="166" r="12" fill="#38bdf8" />
            <circle cx="148" cy="162" r="3.5" fill="#fff" opacity="0.75" />
            <circle cx="246" cy="164" r="11" fill="#ef476f" />
            <circle cx="204" cy="176" r="10" fill="#ffffff" />
            <circle cx="164" cy="202" r="10" fill="#ffd166" />
            <circle cx="238" cy="204" r="12" fill="#f97316" />
          </g>
        </svg>
      );

    case 'snow-globe':
      return (
        <svg className="artwork" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="sg-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="55%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
            <linearGradient id="sg-inside" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0c4a6e" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#sg-bg)" />
          {/* Globe outer glow */}
          <circle cx="200" cy="120" r="100" fill="#e0f2fe" opacity="0.32" />
          {/* Wooden base */}
          <path d="M126 196 H274 L288 238 H112 Z" fill="#8b4513" />
          <rect x="148" y="210" width="104" height="14" rx="7" fill="#ffd166" />
          {/* Glass sphere */}
          <circle cx="200" cy="120" r="88" fill="url(#sg-inside)" stroke="#ffffff" strokeWidth="6" />
          {/* Snow ground */}
          <path d="M120 158 Q200 132 280 158 A88 88 0 0 1 120 158 Z" fill="#f8fafc" />
          {/* Mini cabin */}
          <rect x="198" y="128" width="44" height="30" rx="3" fill="#c2410c" />
          <polygon points="190,130 220,104 250,130" fill="#ffffff" />
          <rect x="214" y="140" width="12" height="18" rx="3" fill="#fde047" />
          {/* Mini pine */}
          <polygon points="168,94 142,152 194,152" fill="#10b981" />
          <polygon points="168,78 150,120 186,120" fill="#34d399" />
          {/* Swirling snowflakes */}
          <g fill="#ffffff">
            <circle cx="152" cy="78" r="4" />
            <circle cx="212" cy="64" r="3.5" />
            <circle cx="248" cy="88" r="4.5" />
            <circle cx="188" cy="74" r="3" />
            <circle cx="136" cy="112" r="3.5" />
            <circle cx="262" cy="122" r="3" />
            <circle cx="200" cy="96" r="2.8" />
          </g>
          {/* Glass shine arc */}
          <path d="M142 96 A64 64 0 0 1 196 52" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" opacity="0.6" fill="none" />
        </svg>
      );

    case 'gingerbread':
      return (
        <svg className="artwork" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="gb-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9a3412" />
              <stop offset="55%" stopColor="#ea580c" />
              <stop offset="100%" stopColor="#fb923c" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#gb-bg)" />
          <ellipse cx="200" cy="222" rx="154" ry="26" fill="#ffedd5" opacity="0.88" />
          {/* House base */}
          <rect x="108" y="114" width="184" height="106" rx="10" fill="#b45309" />
          {/* Roof */}
          <polygon points="84,120 200,40 316,120" fill="#78350f" />
          {/* Thick snow/icing scallop */}
          <path d="M84 120 Q106 136 126 116 Q146 136 166 116 Q186 136 200 116 Q214 136 234 116 Q254 136 274 116 Q294 136 316 120" stroke="#ffffff" strokeWidth="13" strokeLinecap="round" fill="none" />
          {/* Chimney */}
          <rect x="242" y="54" width="28" height="44" rx="5" fill="#991b1b" />
          <rect x="236" y="48" width="40" height="12" rx="6" fill="#ffffff" />
          {/* Arched door */}
          <path d="M170 220 V168 A30 30 0 0 1 230 168 V220 Z" fill="#451a03" stroke="#ffffff" strokeWidth="6" />
          {/* Wreath */}
          <circle cx="200" cy="176" r="14" stroke="#10b981" strokeWidth="7" fill="none" />
          <circle cx="200" cy="162" r="5" fill="#ef476f" />
          {/* Candy windows */}
          <rect x="126" y="148" width="30" height="30" rx="6" fill="#fef08a" stroke="#ffffff" strokeWidth="4" />
          <rect x="244" y="148" width="30" height="30" rx="6" fill="#fef08a" stroke="#ffffff" strokeWidth="4" />
          {/* Peppermint roof badge */}
          <circle cx="200" cy="86" r="16" fill="#ef476f" stroke="#ffffff" strokeWidth="4" />
          <circle cx="200" cy="86" r="6" fill="#ffffff" />
          {/* Gumdrops */}
          <circle cx="122" cy="212" r="9" fill="#ef476f" />
          <circle cx="144" cy="216" r="8" fill="#10b981" />
          <circle cx="256" cy="216" r="8" fill="#38bdf8" />
          <circle cx="278" cy="212" r="9" fill="#ffd166" />
        </svg>
      );

    case 'jingle-piano':
      return (
        <svg className="artwork" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="jp-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ca8a04" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#jp-bg)" />
          <circle cx="200" cy="90" r="120" fill="#fef9c3" opacity="0.28" />
          {/* Floating musical notes */}
          <g fill="#ffffff" opacity="0.92">
            <path d="M118 76 V34 L162 24 V66" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="110" cy="78" r="11" />
            <circle cx="154" cy="68" r="11" />
            <path d="M272 86 V42 L308 32" stroke="#fef08a" strokeWidth="7" strokeLinecap="round" fill="none" />
            <circle cx="264" cy="88" r="11" fill="#fef08a" />
          </g>
          {/* Keyboard frame */}
          <rect x="44" y="110" width="312" height="126" rx="18" fill="#451a03" />
          <g transform="translate(56,122)">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect
                key={i}
                x={i * 41}
                y="0"
                width="37"
                height="102"
                rx="8"
                fill={i === 2 ? '#ef476f' : i === 4 ? '#10b981' : '#ffffff'}
              />
            ))}
            {[26, 67, 149, 190, 231].map((x, idx) => (
              <rect key={idx} x={x} y="0" width="24" height="60" rx="6" fill="#1e293b" />
            ))}
          </g>
        </svg>
      );

    case 'naughty-nice':
      return (
        <svg className="artwork" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="nn-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9f1239" />
              <stop offset="55%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#fb7185" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#nn-bg)" />
          <circle cx="64" cy="60" r="80" fill="#ffe4e6" opacity="0.16" />
          {/* Official Certificate */}
          <g transform="translate(68,42) rotate(-3)">
            <rect width="264" height="176" rx="20" fill="#fffbeb" />
            <rect x="14" y="14" width="236" height="148" rx="12" fill="none" stroke="#f59e0b" strokeWidth="4" />
            <rect x="72" y="42" width="120" height="16" rx="8" fill="#10b981" />
            <rect x="52" y="76" width="160" height="10" rx="5" fill="#d6d3d1" />
            <rect x="74" y="98" width="116" height="10" rx="5" fill="#d6d3d1" />
            <rect x="52" y="128" width="84" height="10" rx="5" fill="#f59e0b" opacity="0.6" />
            {/* Ribbon & Wax seal */}
            <polygon points="200,124 188,166 206,154 222,168 214,124" fill="#be123c" />
            <circle cx="206" cy="122" r="26" fill="#e11d48" stroke="#fff" strokeWidth="4" />
            <polygon points="206,106 211,117 223,118 214,126 216,138 206,132 196,138 198,126 189,118 201,117" fill="#ffd166" />
          </g>
        </svg>
      );

    case 'santa-tracker':
      return (
        <svg className="artwork" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="st-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#083344" />
              <stop offset="55%" stopColor="#0891b2" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#st-bg)" />
          {/* Stylised continents */}
          <path d="M26 88 Q88 52 140 88 Q128 148 80 158 Q28 134 26 88 Z" fill="#10b981" opacity="0.72" />
          <path d="M168 58 Q242 40 296 76 Q326 124 278 164 Q212 162 184 118 Z" fill="#34d399" opacity="0.72" />
          <path d="M300 162 Q358 150 382 192 Q356 226 306 214 Z" fill="#10b981" opacity="0.75" />
          {/* Radar rings */}
          <circle cx="238" cy="112" r="56" stroke="#ffffff" strokeWidth="2" opacity="0.28" />
          <circle cx="238" cy="112" r="34" stroke="#ffd166" strokeWidth="2.5" opacity="0.55" />
          {/* Route arc */}
          <path d="M84 108 Q166 28 238 112 T344 186" stroke="#ffd166" strokeWidth="5" strokeDasharray="10 8" strokeLinecap="round" fill="none" />
          <circle cx="84" cy="108" r="9" fill="#ffffff" />
          <circle cx="344" cy="186" r="8" fill="#fef08a" />
          {/* Live Santa marker */}
          <circle cx="238" cy="112" r="18" fill="#ef476f" stroke="#ffffff" strokeWidth="4" />
          <circle cx="238" cy="112" r="6" fill="#ffd166" />
        </svg>
      );

    case 'cozy-fireplace':
      return (
        <svg className="artwork" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="cf-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#431407" />
              <stop offset="50%" stopColor="#7c2d12" />
              <stop offset="100%" stopColor="#c2410c" />
            </linearGradient>
            <radialGradient id="cf-glow" cx="50%" cy="62%" r="48%">
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.6" />
              <stop offset="55%" stopColor="#f97316" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="260" fill="url(#cf-bg)" />
          <rect width="400" height="260" fill="url(#cf-glow)" />
          {/* Brick surround */}
          <rect x="88" y="60" width="224" height="178" rx="14" fill="#9a3412" />
          <rect x="68" y="42" width="264" height="24" rx="10" fill="#78350f" />
          {/* Stockings hanging */}
          <rect x="108" y="66" width="24" height="36" rx="6" fill="#ef476f" />
          <rect x="104" y="62" width="32" height="10" rx="5" fill="#ffffff" />
          <rect x="268" y="66" width="24" height="36" rx="6" fill="#10b981" />
          <rect x="264" y="62" width="32" height="10" rx="5" fill="#ffffff" />
          {/* Hearth arch */}
          <path d="M126 238 V148 Q200 84 274 148 V238 Z" fill="#1f110b" />
          {/* Flames */}
          <path d="M200 116 Q244 168 214 212 Q200 222 186 212 Q156 168 200 116 Z" fill="#f97316" />
          <path d="M200 144 Q226 178 208 208 Q200 214 192 208 Q174 178 200 144 Z" fill="#ffd166" />
          <path d="M200 168 Q214 188 204 206 Q200 210 196 206 Q186 188 200 168 Z" fill="#fffbeb" />
          {/* Logs */}
          <rect x="150" y="210" width="100" height="18" rx="9" fill="#5c2d16" transform="rotate(-7 200 219)" />
          <rect x="150" y="210" width="100" height="18" rx="9" fill="#3f1e0e" transform="rotate(7 200 219)" />
        </svg>
      );

    case 'secret-santa':
      return (
        <svg className="artwork" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="ss-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f766e" />
              <stop offset="55%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#5eead4" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#ss-bg)" />
          <circle cx="330" cy="60" r="88" fill="#ccfbf1" opacity="0.25" />
          {/* Envelope */}
          <g transform="translate(80,58) rotate(-2)">
            <rect width="240" height="150" rx="20" fill="#fefce8" />
            <path d="M8 14 L120 94 L232 14" stroke="#e2d9b8" strokeWidth="6" strokeLinejoin="round" fill="#fef9c3" />
            {/* Wax seal */}
            <circle cx="120" cy="92" r="28" fill="#ef476f" stroke="#ffffff" strokeWidth="4" />
            <polygon points="120,74 125,86 138,87 128,96 131,108 120,101 109,108 112,96 102,87 115,86" fill="#ffd166" />
          </g>
          {/* Floating sparkles */}
          <circle cx="56" cy="196" r="8" fill="#ffd166" />
          <circle cx="348" cy="186" r="10" fill="#ffffff" opacity="0.8" />
          <circle cx="334" cy="48" r="6" fill="#ffd166" />
        </svg>
      );

    default:
      return null;
  }
}
