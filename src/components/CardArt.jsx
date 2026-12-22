// Handcrafted editorial SVG cover artwork for each Noel Arcade card.

export default function CardArt({ id }) {
  switch (id) {
    case 'gift-catcher':
      return (
        <svg className="artwork" viewBox="0 0 400 180" fill="none">
          <rect width="400" height="180" fill="#101d22" />
          <circle cx="315" cy="44" r="22" fill="#f0cf8e" opacity="0.9" />
          <circle cx="80" cy="32" r="2" fill="#f6f1e7" opacity="0.7" />
          <circle cx="195" cy="24" r="1.5" fill="#f6f1e7" opacity="0.6" />
          <circle cx="248" cy="60" r="2" fill="#f0cf8e" opacity="0.8" />
          <path d="M0 148 Q120 128 240 146 T400 138 V180 H0 Z" fill="#182b2e" />
          {/* Falling gifts */}
          <g transform="translate(120,42) rotate(-12)">
            <rect width="30" height="30" rx="4" fill="#c83e37" />
            <rect x="12" width="6" height="30" fill="#f0cf8e" />
            <rect y="12" width="30" height="6" fill="#f0cf8e" />
          </g>
          <g transform="translate(226,64) rotate(14)">
            <rect width="26" height="26" rx="4" fill="#2d6f55" />
            <rect x="10.5" width="5" height="26" fill="#f6f1e7" />
            <rect y="10.5" width="26" height="5" fill="#f6f1e7" />
          </g>
          {/* Sleigh */}
          <g transform="translate(148,118)">
            <path d="M6 22 H84 Q96 22 100 10 L104 2 H94 L90 12 H10 Z" fill="#c83e37" />
            <path d="M4 28 H94 Q108 28 112 16" stroke="#d9b166" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <circle cx="24" cy="12" r="5" fill="#d9b166" />
            <circle cx="48" cy="10" r="6" fill="#2d6f55" />
          </g>
        </svg>
      );

    case 'rooftop-delivery':
      return (
        <svg className="artwork" viewBox="0 0 400 180" fill="none">
          <rect width="400" height="180" fill="#0d171d" />
          <circle cx="88" cy="48" r="24" fill="#e8e2d2" opacity="0.88" />
          <circle cx="96" cy="44" r="22" fill="#0d171d" />
          <rect x="20" y="106" width="110" height="74" fill="#172428" />
          <polygon points="10,108 75,78 140,108" fill="#e5e1d8" opacity="0.92" />
          <rect x="92" y="70" width="20" height="26" fill="#7a302b" />
          <rect x="89" y="66" width="26" height="6" rx="2" fill="#f0ebe1" />
          <rect x="172" y="118" width="118" height="62" fill="#132024" />
          <polygon points="162,120 231,90 300,120" fill="#d9d6cc" opacity="0.88" />
          <rect x="242" y="84" width="20" height="22" fill="#6b2b27" />
          <rect x="318" y="96" width="90" height="84" fill="#1b2b2e" />
          <polygon points="308,98 363,70 418,98" fill="#ece8de" opacity="0.9" />
          {/* Warm window */}
          <rect x="52" y="128" width="18" height="22" rx="2" fill="#d9b166" />
          <rect x="208" y="138" width="18" height="20" rx="2" fill="#d9b166" opacity="0.85" />
          {/* Dropped gift */}
          <rect x="95" y="42" width="14" height="14" rx="2" fill="#c83e37" />
          <rect x="100.5" y="42" width="3" height="14" fill="#f0cf8e" />
          {/* Arc trail */}
          <path d="M135 58 Q185 32 232 62" stroke="#d9b166" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
        </svg>
      );

    case 'emoji-quiz':
      return (
        <svg className="artwork" viewBox="0 0 400 180" fill="none">
          <rect width="400" height="180" fill="#1b1416" />
          <circle cx="200" cy="90" r="110" fill="#c83e37" opacity="0.14" />
          <rect x="58" y="48" width="128" height="86" rx="14" fill="#231c1e" stroke="rgba(240,207,142,0.32)" strokeWidth="1.5" transform="rotate(-6 122 91)" />
          <rect x="140" y="42" width="128" height="90" rx="14" fill="#2c2224" stroke="rgba(240,207,142,0.48)" strokeWidth="1.5" />
          <rect x="218" y="50" width="126" height="84" rx="14" fill="#1d2b24" stroke="rgba(246,241,231,0.2)" strokeWidth="1.5" transform="rotate(6 281 92)" />
          <text x="204" y="99" textAnchor="middle" fill="#f0cf8e" fontFamily="Fraunces, Georgia, serif" fontSize="44" fontWeight="600">?</text>
          <circle cx="110" cy="88" r="10" fill="#d9b166" opacity="0.6" />
          <circle cx="288" cy="88" r="10" fill="#2d6f55" opacity="0.9" />
          <rect x="172" y="114" width="64" height="6" rx="3" fill="rgba(246,241,231,0.18)" />
        </svg>
      );

    case 'tree-decorator':
      return (
        <svg className="artwork" viewBox="0 0 400 180" fill="none">
          <rect width="400" height="180" fill="#101a16" />
          <circle cx="200" cy="94" r="95" fill="#2d6f55" opacity="0.2" />
          <rect x="190" y="142" width="20" height="24" rx="2" fill="#5e3d28" />
          <polygon points="200,32 152,92 248,92" fill="#235c45" />
          <polygon points="200,60 138,118 262,118" fill="#2a6b50" />
          <polygon points="200,88 124,146 276,146" fill="#327c5e" />
          <path d="M168 74 Q200 88 232 74" stroke="#f0cf8e" strokeWidth="2" opacity="0.75" fill="none" />
          <path d="M150 106 Q200 124 250 106" stroke="#f0cf8e" strokeWidth="2" opacity="0.75" fill="none" />
          {/* Star */}
          <polygon points="200,16 204,26 215,27 207,34 209,45 200,39 191,45 193,34 185,27 196,26" fill="#f0cf8e" />
          {/* Ornaments */}
          <circle cx="182" cy="84" r="6" fill="#c83e37" />
          <circle cx="218" cy="100" r="6.5" fill="#d9b166" />
          <circle cx="164" cy="126" r="7" fill="#c83e37" />
          <circle cx="236" cy="128" r="6.5" fill="#f6f1e7" />
          <circle cx="198" cy="130" r="6" fill="#d9b166" />
        </svg>
      );

    case 'snow-globe':
      return (
        <svg className="artwork" viewBox="0 0 400 180" fill="none">
          <rect width="400" height="180" fill="#10181f" />
          <circle cx="200" cy="84" r="62" fill="#182b36" stroke="rgba(246,241,231,0.34)" strokeWidth="2" />
          <path d="M148 118 Q200 100 252 118 A62 62 0 0 1 148 118 Z" fill="#eae6dc" />
          <polygon points="200,66 176,106 224,106" fill="#2d6f55" />
          <rect x="210" y="92" width="24" height="18" fill="#8b4f35" />
          <polygon points="206,92 222,78 238,92" fill="#f2ede3" />
          {/* Glass reflection */}
          <path d="M162 62 A46 46 0 0 1 196 34" stroke="rgba(255,255,255,0.38)" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Flakes */}
          <circle cx="172" cy="54" r="2.2" fill="#fff" />
          <circle cx="222" cy="50" r="1.8" fill="#fff" />
          <circle cx="194" cy="48" r="2" fill="#fff" />
          <circle cx="236" cy="70" r="2.4" fill="#fff" />
          <circle cx="164" cy="86" r="1.8" fill="#fff" />
          {/* Wooden base */}
          <path d="M150 132 H250 L258 156 H142 Z" fill="#6b442c" />
          <rect x="166" y="140" width="68" height="8" rx="3" fill="#d9b166" />
        </svg>
      );

    case 'gingerbread':
      return (
        <svg className="artwork" viewBox="0 0 400 180" fill="none">
          <rect width="400" height="180" fill="#1b1411" />
          <ellipse cx="200" cy="148" rx="124" ry="18" fill="#2a201b" />
          <rect x="128" y="82" width="144" height="72" rx="4" fill="#9c5f34" />
          <polygon points="110,86 200,32 290,86" fill="#7c4724" />
          <path d="M110 86 Q128 96 142 84 Q158 96 174 84 Q190 96 200 84 Q216 96 232 84 Q248 96 264 84 Q278 96 290 86" stroke="#f6f1e7" strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Door */}
          <rect x="180" y="106" width="40" height="48" rx="20" fill="#5e321a" stroke="#f6f1e7" strokeWidth="3" />
          {/* Gumdrops */}
          <circle cx="144" cy="134" r="6" fill="#c83e37" />
          <circle cx="158" cy="138" r="5.5" fill="#2d6f55" />
          <circle cx="242" cy="138" r="5.5" fill="#d9b166" />
          <circle cx="256" cy="134" r="6" fill="#c83e37" />
          <circle cx="200" cy="64" r="10" fill="#d9b166" opacity="0.9" stroke="#f6f1e7" strokeWidth="2.5" />
        </svg>
      );

    case 'jingle-piano':
      return (
        <svg className="artwork" viewBox="0 0 400 180" fill="none">
          <rect width="400" height="180" fill="#171412" />
          <circle cx="200" cy="54" r="90" fill="#d9b166" opacity="0.12" />
          <g transform="translate(68,68)">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect
                key={i}
                x={i * 38}
                y="0"
                width="34"
                height="90"
                rx="6"
                fill={i === 2 || i === 4 ? '#f0cf8e' : '#f4efe6'}
              />
            ))}
            {[24, 62, 138, 176, 214].map((x, idx) => (
              <rect key={idx} x={x} y="0" width="22" height="54" rx="4" fill="#1b1917" />
            ))}
          </g>
          <path d="M168 38 L168 20 L198 14 L198 32" stroke="#d9b166" strokeWidth="2.5" fill="none" />
          <circle cx="163" cy="39" r="5" fill="#d9b166" />
          <circle cx="193" cy="33" r="5" fill="#d9b166" />
        </svg>
      );

    case 'naughty-nice':
      return (
        <svg className="artwork" viewBox="0 0 400 180" fill="none">
          <rect width="400" height="180" fill="#191315" />
          <rect x="96" y="28" width="208" height="124" rx="14" fill="#f3ede0" />
          <rect x="108" y="40" width="184" height="100" rx="8" fill="none" stroke="#c8a056" strokeWidth="1.5" />
          <text x="200" y="76" textAnchor="middle" fill="#18231e" fontFamily="Fraunces, Georgia, serif" fontSize="22" fontWeight="600">Nice List</text>
          <line x1="142" y1="92" x2="258" y2="92" stroke="#c8b99e" strokeWidth="2" />
          <line x1="158" y1="106" x2="242" y2="106" stroke="#c8b99e" strokeWidth="2" />
          {/* Wax seal */}
          <circle cx="272" cy="126" r="18" fill="#c83e37" />
          <circle cx="272" cy="126" r="13" fill="none" stroke="rgba(255,240,220,0.45)" strokeWidth="1.5" />
        </svg>
      );

    case 'santa-tracker':
      return (
        <svg className="artwork" viewBox="0 0 400 180" fill="none">
          <rect width="400" height="180" fill="#0d181b" />
          <path d="M56 76 Q102 52 138 78 Q120 112 88 118 Q54 106 56 76 Z" fill="#1f3b38" />
          <path d="M180 54 Q238 42 276 68 Q298 92 270 116 Q216 112 192 92 Z" fill="#1f3b38" />
          <path d="M294 108 Q336 102 356 126 Q334 148 298 142 Z" fill="#1f3b38" />
          <path d="M98 78 Q186 24 268 72 T332 122" stroke="#d9b166" strokeWidth="2" strokeDasharray="5 5" fill="none" />
          <circle cx="98" cy="78" r="5" fill="#f0cf8e" />
          <circle cx="268" cy="72" r="8" fill="#c83e37" />
          <circle cx="268" cy="72" r="14" stroke="#c83e37" strokeWidth="1.5" opacity="0.5" />
          <circle cx="332" cy="122" r="4" fill="#f6f1e7" opacity="0.7" />
        </svg>
      );

    case 'cozy-fireplace':
      return (
        <svg className="artwork" viewBox="0 0 400 180" fill="none">
          <rect width="400" height="180" fill="#17120e" />
          <rect x="116" y="40" width="168" height="122" rx="8" fill="#3a2a22" />
          <rect x="104" y="34" width="192" height="14" rx="4" fill="#5b3d2b" />
          <path d="M142 162 V102 Q200 62 258 102 V162 Z" fill="#110c09" />
          <ellipse cx="200" cy="138" rx="44" ry="26" fill="#d97b29" opacity="0.22" />
          {/* Flames */}
          <path d="M200 94 Q226 126 208 152 Q200 156 192 152 Q174 126 200 94 Z" fill="#d95a29" />
          <path d="M200 112 Q216 132 204 150 Q200 152 196 150 Q184 132 200 112 Z" fill="#f0cf8e" />
          {/* Logs */}
          <rect x="168" y="146" width="64" height="12" rx="6" fill="#4f2d1b" transform="rotate(-8 200 152)" />
          <rect x="168" y="146" width="64" height="12" rx="6" fill="#3d2214" transform="rotate(8 200 152)" />
        </svg>
      );

    case 'secret-santa':
      return (
        <svg className="artwork" viewBox="0 0 400 180" fill="none">
          <rect width="400" height="180" fill="#131a18" />
          <rect x="112" y="54" width="176" height="96" rx="12" fill="#e9e1d2" />
          <path d="M112 64 L200 112 L288 64" stroke="#b5a890" strokeWidth="2" fill="#dfd5c3" />
          <circle cx="200" cy="108" r="16" fill="#c83e37" />
          <polygon points="200,98 203,105 210,106 205,110 206,117 200,113 194,117 195,110 190,106 197,105" fill="#f0cf8e" />
        </svg>
      );

    default:
      return null;
  }
}
