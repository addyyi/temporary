import { useRef, useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { sfx } from '../utils/sound';

const CANDIES = [
  { id: 'gumdrop-red', label: 'Berry Drop', color: '#c83e37' },
  { id: 'gumdrop-green', label: 'Mint Drop', color: '#2d6f55' },
  { id: 'gumdrop-gold', label: 'Honey Drop', color: '#d9b166' },
  { id: 'icing', label: 'Sugar Dot', color: '#f6f1e7' },
  { id: 'cane', label: 'Candy Cane', color: '#da4941' },
  { id: 'wreath', label: 'Mini Wreath', color: '#2f825f' },
];

export default function GingerbreadBuilder() {
  const svgRef = useRef(null);
  const [brush, setBrush] = useState(CANDIES[0]);
  const [roofIcing, setRoofIcing] = useState(true);
  const [decorations, setDecorations] = useState([
    { x: 146, y: 274, type: 'gumdrop-red', color: '#c83e37' },
    { x: 168, y: 282, type: 'gumdrop-green', color: '#2d6f55' },
    { x: 252, y: 282, type: 'gumdrop-gold', color: '#d9b166' },
    { x: 274, y: 274, type: 'gumdrop-red', color: '#c83e37' },
  ]);

  const placeCandy = (e) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 420;
    const y = ((e.clientY - rect.top) / rect.height) * 380;
    sfx.chime();
    setDecorations((prev) => [...prev, { x, y, type: brush.id, color: brush.color }]);
  };

  const downloadHouse = () => {
    sfx.click();
    const svg = svgRef.current;
    if (!svg) return;
    const source = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 840;
      canvas.height = 760;
      canvas.getContext('2d').drawImage(img, 0, 0, 840, 760);
      URL.revokeObjectURL(url);
      const a = document.createElement('a');
      a.download = 'gingerbread-house.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
    };
    img.src = url;
  };

  return (
    <div className="experience-panel">
      <div className="split-layout">
        <div
          style={{
            borderRadius: 20,
            overflow: 'hidden',
            border: '1px solid var(--border-subtle)',
            background: '#171210',
          }}
        >
          <svg
            ref={svgRef}
            viewBox="0 0 420 380"
            width="100%"
            onClick={placeCandy}
            style={{ display: 'block', cursor: 'crosshair' }}
          >
            <rect width="420" height="380" fill="#181210" />
            <ellipse cx="210" cy="316" rx="158" ry="26" fill="#e8e2d5" />

            {/* Chimney */}
            <rect x="272" y="96" width="32" height="58" rx="4" fill="#8f532c" />
            <rect x="268" y="92" width="40" height="10" rx="5" fill="#f6f1e7" />

            {/* Walls */}
            <rect x="108" y="178" width="204" height="138" rx="8" fill="#a26338" />
            {/* Roof */}
            <polygon points="84,186 210,82 336,186" fill="#7c4724" />

            {/* Royal icing */}
            {roofIcing && (
              <>
                <path
                  d="M84 186 Q104 202 122 184 Q142 204 162 184 Q184 204 210 184 Q236 204 258 184 Q278 204 298 184 Q316 202 336 186"
                  stroke="#f6f1e7"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M84 184 L210 82 L336 184"
                  stroke="#f6f1e7"
                  strokeWidth="8"
                  strokeLinejoin="round"
                  fill="none"
                />
              </>
            )}

            {/* Round attic window */}
            <circle cx="210" cy="144" r="20" fill="#f0cf8e" stroke="#f6f1e7" strokeWidth="5" />
            <line x1="210" y1="124" x2="210" y2="164" stroke="#7c4724" strokeWidth="3" />
            <line x1="190" y1="144" x2="230" y2="144" stroke="#7c4724" strokeWidth="3" />

            {/* Door */}
            <rect
              x="182"
              y="224"
              width="56"
              height="92"
              rx="28"
              fill="#5d3219"
              stroke="#f6f1e7"
              strokeWidth="5"
            />
            <circle cx="224" cy="274" r="4" fill="#d9b166" />

            {/* Side windows */}
            <rect x="128" y="216" width="38" height="38" rx="6" fill="#f0cf8e" stroke="#f6f1e7" strokeWidth="4" />
            <rect x="254" y="216" width="38" height="38" rx="6" fill="#f0cf8e" stroke="#f6f1e7" strokeWidth="4" />

            {/* Placed candies */}
            {decorations.map((d, idx) => {
              if (d.type === 'cane') {
                return (
                  <g key={idx} transform={`translate(${d.x}, ${d.y}) rotate(-18)`}>
                    <path d="M0 16 V-6 A7 7 0 0 1 14 -6" stroke="#f6f1e7" strokeWidth="6" strokeLinecap="round" fill="none" />
                    <path d="M0 16 V-6 A7 7 0 0 1 14 -6" stroke="#c83e37" strokeWidth="6" strokeDasharray="5 5" strokeLinecap="round" fill="none" />
                  </g>
                );
              }
              if (d.type === 'wreath') {
                return (
                  <g key={idx} transform={`translate(${d.x}, ${d.y})`}>
                    <circle r="11" fill="none" stroke="#2d6f55" strokeWidth="6" />
                    <circle cx="0" cy="-11" r="3.5" fill="#c83e37" />
                  </g>
                );
              }
              return (
                <g key={idx} transform={`translate(${d.x}, ${d.y})`}>
                  <circle r={d.type === 'icing' ? 5 : 8} fill={d.color} />
                  <circle cx="-2" cy="-2" r="2" fill="rgba(255,255,255,0.45)" />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="controls-stack">
          <div className="control-group">
            <span className="field-label">Select candy & click the cottage</span>
            <div className="swatch-row">
              {CANDIES.map((c) => (
                <button
                  key={c.id}
                  className={`swatch-btn ${brush.id === c.id ? 'active' : ''}`}
                  onClick={() => {
                    sfx.click();
                    setBrush(c);
                  }}
                >
                  <span className="color-dot" style={{ background: c.color }} />
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              className="btn btn-spruce btn-sm"
              onClick={() => {
                sfx.click();
                setRoofIcing((v) => !v);
              }}
            >
              {roofIcing ? 'Roof Icing: On' : 'Roof Icing: Off'}
            </button>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => {
                sfx.click();
                setDecorations([]);
              }}
            >
              <RotateCcw size={14} /> Clear Candies
            </button>
          </div>

          <button className="btn btn-gold" onClick={downloadHouse}>
            <Download size={16} /> Save Cottage PNG
          </button>
        </div>
      </div>
    </div>
  );
}
