import { useState, useEffect } from 'react';
import { Navigation, Pause, Play } from 'lucide-react';

const STOPS = [
  { city: 'North Pole', country: 'Arctic', x: 410, y: 34, lx: 0, ly: -12, anchor: 'middle', gifts: 0 },
  { city: 'Tokyo', country: 'Japan', x: 706, y: 152, lx: 0, ly: -12, anchor: 'middle', gifts: 142000000 },
  { city: 'Sydney', country: 'Australia', x: 734, y: 294, lx: 0, ly: 18, anchor: 'middle', gifts: 268000000 },
  { city: 'Mumbai', country: 'India', x: 568, y: 204, lx: 10, ly: 16, anchor: 'start', gifts: 912000000 },
  { city: 'Dubai', country: 'UAE', x: 516, y: 172, lx: 10, ly: -10, anchor: 'start', gifts: 1094000000 },
  { city: 'Cairo', country: 'Egypt', x: 454, y: 176, lx: -10, ly: 16, anchor: 'end', gifts: 1320000000 },
  { city: 'Paris', country: 'France', x: 412, y: 126, lx: 12, ly: 4, anchor: 'start', gifts: 1680000000 },
  { city: 'London', country: 'UK', x: 374, y: 98, lx: -10, ly: -6, anchor: 'end', gifts: 1940000000 },
  { city: 'New York', country: 'USA', x: 228, y: 140, lx: 0, ly: -12, anchor: 'middle', gifts: 2450000000 },
  { city: 'Rio', country: 'Brazil', x: 288, y: 274, lx: 10, ly: 4, anchor: 'start', gifts: 2890000000 },
  { city: 'San Francisco', country: 'USA', x: 132, y: 146, lx: 0, ly: 18, anchor: 'middle', gifts: 3210000000 },
];

export default function SantaTracker() {
  const [segment, setSegment] = useState(0);
  const [t, setT] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setT((prev) => {
        if (prev >= 1) {
          setSegment((s) => (s + 1) % STOPS.length);
          return 0;
        }
        return prev + 0.008;
      });
    }, 80);
    return () => clearInterval(id);
  }, [paused]);

  const from = STOPS[segment];
  const to = STOPS[(segment + 1) % STOPS.length];
  const santaX = from.x + (to.x - from.x) * t;
  const santaY = from.y + (to.y - from.y) * t - Math.sin(t * Math.PI) * 26;
  const giftsLive = Math.round(
    from.gifts + (to.gifts > from.gifts ? to.gifts - from.gifts : 180000000) * t
  );
  const speed = paused ? 0 : 2840 + Math.round(Math.sin(t * Math.PI) * 410);
  const altitude = paused ? 32000 : 34200 + Math.round(Math.sin(t * Math.PI) * 6800);

  return (
    <div className="experience-panel">
      <div className="hud-bar">
        <div className="hud-pills">
          <div className="hud-pill gold">
            <span>Gifts</span> {giftsLive.toLocaleString()}
          </div>
          <div className="hud-pill">
            <span>Speed</span> {speed.toLocaleString()} km/h
          </div>
          <div className="hud-pill">
            <span>Alt</span> {altitude.toLocaleString()} ft
          </div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => setPaused((p) => !p)}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
          {paused ? 'Resume' : 'Pause'}
        </button>
      </div>

      <div
        style={{
          borderRadius: 14,
          overflow: 'hidden',
          border: '1px solid var(--border-subtle)',
          background: '#0c1619',
          marginBottom: 16,
        }}
      >
        <svg viewBox="0 0 820 350" width="100%" style={{ display: 'block' }} role="img" aria-label="Santa global sleigh route map">
          <rect width="820" height="350" fill="#0d181c" />
          <path d="M84,96 Q178,66 254,104 Q242,162 192,188 Q128,176 92,144 Z" fill="#1b3332" />
          <path d="M236,204 Q306,196 322,258 Q292,324 252,312 Q226,266 236,204 Z" fill="#1b3332" />
          <path d="M366,86 Q442,74 476,120 Q448,148 386,144 Z" fill="#1b3332" />
          <path d="M394,154 Q478,144 504,218 Q476,296 426,282 Q396,218 394,154 Z" fill="#1b3332" />
          <path d="M482,82 Q632,58 726,126 Q710,196 602,214 Q522,192 482,148 Z" fill="#1b3332" />
          <path d="M668,248 Q748,240 766,298 Q718,326 664,300 Z" fill="#1b3332" />

          {STOPS.map((s, i) => {
            const nxt = STOPS[(i + 1) % STOPS.length];
            const midX = (s.x + nxt.x) / 2;
            const midY = (s.y + nxt.y) / 2 - 26;
            return (
              <path
                key={s.city}
                d={`M${s.x},${s.y} Q${midX},${midY} ${nxt.x},${nxt.y}`}
                stroke={i === segment ? '#f2d493' : 'rgba(217,177,102,0.22)'}
                strokeWidth={i === segment ? 2.4 : 1.3}
                strokeDasharray="5 5"
                fill="none"
              />
            );
          })}

          {STOPS.map((s, i) => (
            <g key={s.city} onClick={() => { setSegment(i); setT(0); }} style={{ cursor: 'pointer' }}>
              <circle
                cx={s.x}
                cy={s.y}
                r={i === (segment + 1) % STOPS.length ? 6 : 4}
                fill={i <= segment ? '#3f9974' : '#f2d493'}
              />
              <text
                x={s.x + s.lx}
                y={s.y + s.ly}
                textAnchor={s.anchor}
                fill="#e2ddd1"
                fontSize="11.5"
                fontWeight="500"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {s.city}
              </text>
            </g>
          ))}

          <g transform={`translate(${santaX}, ${santaY})`}>
            <circle r="15" fill={paused ? 'rgba(217,177,102,0.22)' : 'rgba(200, 62, 55, 0.28)'} />
            <circle r="7.5" fill={paused ? '#d9b166' : '#c83e37'} stroke="#f6f1e7" strokeWidth="2" />
          </g>
        </svg>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 12,
        }}
      >
        <div className="control-group">
          <span className="field-label">Departed</span>
          <p style={{ fontSize: 18, fontFamily: 'var(--font-display)' }}>{from.city}</p>
          <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{from.country}</p>
        </div>
        <div className="control-group">
          <span className="field-label">Next Stop</span>
          <p style={{ fontSize: 18, fontFamily: 'var(--font-display)', color: '#f2d493' }}>
            {to.city}
          </p>
          <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{to.country}</p>
        </div>
        <div className="control-group">
          <span className="field-label">Route Status</span>
          <p style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 15, color: paused ? '#f2d493' : '#7ac29e' }}>
            <Navigation size={15} /> {paused ? 'Holding Position' : 'On Schedule'}
          </p>
          <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
            Leg {segment + 1} of {STOPS.length}
          </p>
        </div>
      </div>
    </div>
  );
}
