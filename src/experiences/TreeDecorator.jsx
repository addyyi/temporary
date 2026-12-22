import { useRef, useState } from 'react';
import { Download, RotateCcw, Sparkles, Undo2 } from 'lucide-react';
import { sfx } from '../utils/sound';
import { unlockAchievement } from '../utils/storage';

const ORNAMENTS = [
  { id: 'red', label: 'Crimson Bauble', color: '#c83e37' },
  { id: 'gold', label: 'Brass Bauble', color: '#d9b166' },
  { id: 'ivory', label: 'Pearl Bauble', color: '#f3eee2' },
  { id: 'pine', label: 'Emerald Bauble', color: '#3f9974' },
  { id: 'bow', label: 'Ribbon Bow', color: '#b8322b' },
];

const TREE_STYLES = [
  { id: 'spruce', label: 'Classic Spruce', l1: '#1e5940', l2: '#24674b', l3: '#2b7556' },
  { id: 'frost', label: 'Frosted Silver', l1: '#496a6e', l2: '#5a7f82', l3: '#73979a' },
  { id: 'alpine', label: 'Deep Alpine', l1: '#163d30', l2: '#1b4b3c', l3: '#235e4a' },
];

const THEMES = [
  { id: 'midnight', label: 'Alpine Night', bg: '#0f1b1f', card: '#142429' },
  { id: 'burgundy', label: 'Warm Hearth', bg: '#221314', card: '#2c191a' },
  { id: 'parchment', label: 'Cream Card', bg: '#ece4d3', card: '#f6f1e6', light: true },
];

export default function TreeDecorator() {
  const [selectedOrn, setSelectedOrn] = useState(ORNAMENTS[0]);
  const [treeStyle, setTreeStyle] = useState(TREE_STYLES[0]);
  const [items, setItems] = useState([
    { x: 185, y: 155, color: '#c83e37', id: 'red' },
    { x: 222, y: 188, color: '#d9b166', id: 'gold' },
    { x: 162, y: 235, color: '#f3eee2', id: 'ivory' },
    { x: 242, y: 255, color: '#c83e37', id: 'red' },
    { x: 196, y: 286, color: '#d9b166', id: 'gold' },
  ]);
  const [lightsOn, setLightsOn] = useState(true);
  const [garlandOn, setGarlandOn] = useState(true);
  const [theme, setTheme] = useState(THEMES[0]);
  const [message, setMessage] = useState('Wishing you warmth, wonder & bright holidays.');
  const [sender, setSender] = useState('— With love');
  const svgRef = useRef(null);

  const handlePlace = (e) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 400;
    const y = ((e.clientY - rect.top) / rect.height) * 460;
    if (y < 95 || y > 355) return;
    sfx.chime();
    setItems((prev) => [...prev, { x, y, color: selectedOrn.color, id: selectedOrn.id }]);
  };

  const undoLast = () => {
    sfx.click();
    setItems((prev) => prev.slice(0, -1));
  };

  const downloadCard = () => {
    sfx.click();
    const svg = svgRef.current;
    if (!svg) return;
    const source = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 920;
      canvas.getContext('2d').drawImage(img, 0, 0, 800, 920);
      URL.revokeObjectURL(url);
      const a = document.createElement('a');
      a.download = 'noel-greeting-card.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
      unlockAchievement('card_export');
    };
    img.src = url;
  };

  const textFill = theme.light ? '#1b241f' : '#f6f1e7';
  const subFill = theme.light ? '#5a5347' : '#b7b1a4';

  return (
    <div className="experience-panel">
      <div className="split-layout">
        <div
          style={{
            borderRadius: 20,
            overflow: 'hidden',
            border: '1px solid var(--border-subtle)',
            background: theme.bg,
            maxWidth: 460,
            width: '100%',
            margin: '0 auto',
          }}
        >
          <svg
            ref={svgRef}
            viewBox="0 0 400 460"
            width="100%"
            onClick={handlePlace}
            style={{ display: 'block', cursor: 'crosshair' }}
          >
            <rect width="400" height="460" fill={theme.bg} />
            <rect
              x="16"
              y="16"
              width="368"
              height="428"
              rx="16"
              fill={theme.card}
              stroke="rgba(217,177,102,0.35)"
              strokeWidth="1.5"
            />
            <circle cx="62" cy="68" r="2" fill="#d9b166" opacity="0.65" />
            <circle cx="332" cy="84" r="2.2" fill="#d9b166" opacity="0.6" />
            <circle cx="96" cy="126" r="1.5" fill={textFill} opacity="0.35" />
            <circle cx="308" cy="144" r="1.5" fill={textFill} opacity="0.35" />

            <rect x="184" y="328" width="32" height="36" rx="4" fill="#5e3b24" />
            <ellipse cx="200" cy="364" rx="84" ry="9" fill="rgba(0,0,0,0.22)" />

            <polygon points="200,82 132,188 268,188" fill={treeStyle.l1} />
            <polygon points="200,132 114,262 286,262" fill={treeStyle.l2} />
            <polygon points="200,192 92,334 308,334" fill={treeStyle.l3} />

            {garlandOn && (
              <>
                <path d="M150 174 Q200 198 250 174" stroke="rgba(240,207,142,0.72)" strokeWidth="2.5" fill="none" />
                <path d="M126 244 Q200 274 274 244" stroke="rgba(240,207,142,0.72)" strokeWidth="2.5" fill="none" />
                <path d="M108 310 Q200 342 292 310" stroke="rgba(240,207,142,0.72)" strokeWidth="2.5" fill="none" />
              </>
            )}

            {lightsOn &&
              [
                [172, 152], [224, 154], [152, 210], [200, 216], [248, 212],
                [134, 282], [176, 294], [226, 292], [268, 284],
              ].map(([lx, ly], idx) => (
                <g key={idx}>
                  <circle cx={lx} cy={ly} r="9" fill="#f0cf8e" opacity="0.28" />
                  <circle cx={lx} cy={ly} r="3.2" fill="#fff3c9" />
                </g>
              ))}

            <polygon points="200,52 206,69 224,70 210,81 215,98 200,88 185,98 190,81 176,70 194,69" fill="#f0cf8e" />

            {items.map((it, i) =>
              it.id === 'bow' ? (
                <g key={i} transform={`translate(${it.x}, ${it.y})`}>
                  <polygon points="0,0 -11,-7 -11,7" fill={it.color} />
                  <polygon points="0,0 11,-7 11,7" fill={it.color} />
                  <circle r="3.5" fill="#f0cf8e" />
                </g>
              ) : (
                <g key={i} transform={`translate(${it.x}, ${it.y})`}>
                  <rect x="-2.5" y="-11" width="5" height="4" fill="#d9b166" />
                  <circle r="8.5" fill={it.color} />
                  <circle cx="-2.8" cy="-2.8" r="2.2" fill="rgba(255,255,255,0.45)" />
                </g>
              )
            )}

            <text x="200" y="394" textAnchor="middle" fill={textFill} fontFamily="Fraunces, Georgia, serif" fontSize="14.5" fontWeight="600">
              {message.slice(0, 44)}
            </text>
            <text x="200" y="418" textAnchor="middle" fill={subFill} fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12">
              {sender}
            </text>
          </svg>
        </div>

        <div className="controls-stack">
          <div className="control-group">
            <span className="field-label">1. Pick ornament & click the tree</span>
            <div className="swatch-row">
              {ORNAMENTS.map((o) => (
                <button
                  key={o.id}
                  className={`swatch-btn ${selectedOrn.id === o.id ? 'active' : ''}`}
                  onClick={() => { sfx.click(); setSelectedOrn(o); }}
                >
                  <span className="color-dot" style={{ background: o.color }} />
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <span className="field-label">2. Tree style</span>
            <div className="swatch-row">
              {TREE_STYLES.map((ts) => (
                <button
                  key={ts.id}
                  className={`swatch-btn ${treeStyle.id === ts.id ? 'active' : ''}`}
                  onClick={() => { sfx.click(); setTreeStyle(ts); }}
                >
                  <span className="color-dot" style={{ background: ts.l2 }} />
                  {ts.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <span className="field-label">3. Card theme</span>
            <div className="swatch-row">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  className={`swatch-btn ${theme.id === t.id ? 'active' : ''}`}
                  onClick={() => { sfx.click(); setTheme(t); }}
                >
                  <span className="color-dot" style={{ background: t.bg }} />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label className="field-label" htmlFor="card-msg">4. Holiday message</label>
              <input id="card-msg" className="text-input" maxLength={44} value={message} onChange={(e) => setMessage(e.target.value)} />
            </div>
            <div>
              <label className="field-label" htmlFor="card-sender">Signature</label>
              <input id="card-sender" className="text-input" maxLength={32} value={sender} onChange={(e) => setSender(e.target.value)} />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button className="btn btn-spruce btn-sm" onClick={() => { sfx.click(); setLightsOn((l) => !l); }}>
              <Sparkles size={14} /> {lightsOn ? 'Lights On' : 'Lights Off'}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => { sfx.click(); setGarlandOn((g) => !g); }}>
              {garlandOn ? 'Garland On' : 'Garland Off'}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={undoLast} disabled={items.length === 0}>
              <Undo2 size={14} /> Undo
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => { sfx.click(); setItems([]); }}>
              <RotateCcw size={14} /> Clear
            </button>
            <button className="btn btn-gold" onClick={downloadCard}>
              <Download size={15} /> Download PNG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
