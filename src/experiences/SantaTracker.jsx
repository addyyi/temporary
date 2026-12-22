import { useEffect, useState } from 'react';
import { Navigation, Pause, Play } from 'lucide-react';

const STOPS = [
  { city: 'North Pole', country: 'Arctic', x: 400, y: 28, gifts: 0 },
  { city: 'Tokyo', country: 'Japan', x: 708, y: 152, gifts: 142000000 },
  { city: 'Sydney', country: 'Australia', x: 734, y: 294, gifts: 268000000 },
  { city: 'Mumbai', country: 'India', x: 562, y: 196, gifts: 912000000 },
  { city: 'Dubai', country: 'UAE', x: 516, y: 176, gifts: 1094000000 },
  { city: 'Cairo', country: 'Egypt', x: 462, y: 168, gifts: 1320000000 },
  { city: 'Paris', country: 'France', x: 402, y: 122, gifts: 1680000000 },
  { city: 'London', country: 'UK', x: 386, y: 108, gifts: 1940000000 },
  { city: 'New York', country: 'USA', x: 228, y: 138, gifts: 2450000000 },
  { city: 'Rio de Janeiro', country: 'Brazil', x: 286, y: 274, gifts: 2890000000 },
  { city: 'San Francisco', country: 'USA', x: 138, y: 144, gifts: 3210000000 },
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
        return prev + 0.015;
      });
    }, 60);
    return () => clearInterval(id);
  }, [paused]);

  const from = STOPS[segment];
  const to = STOPS[(segment + 1) % STOPS.length];
  const santaX = from.x + (to.x - from.x) * t;
  const santaY = from.y + (to.y - from.y) * t - Math.sin(t * Math.PI) * 28;
  const giftsLive = Math.round(
    from.gifts + (to.gifts > from.gifts ? to.gifts - from.gifts : 180000000) * t
  );
  const speed = 2840 + Math.round(Math.sin(t * Math.PI) * 410);
  const altitude = 34200 + Math.round(Math.sin(t * Math.PI) * 6800);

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
            <span>Altitude</span> {altitude.toLocaleString()} ft
          </div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => setPaused((p) => !p)}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
          {paused ? 'Resume' : 'Pause'}
        </button>
      </div>

      <div
        style={{
          borderRadius: 18,
          overflow: 'hidden',
          border: '1px solid var(--border-subtle)',
          background: '#0c1619',
          marginBottom: 20,
        }}
      >
        <svg viewBox="0 0 820 360" width="100%" style={{ display: 'block' }}>
          <rect width="820" height="360" fill="#0d181c" />
          {/* Stylized continents */}
          <path d="M84,96 Q178,66 254,104 Q242,162 192,188 Q128,176 92,144 Z" fill="#1b3332" />
          <path d="M236,204 Q306,196 322,258 Q292,324 252,312 Q226,266 236,204 Z" fill="#1b3332" />
          <path d="M366,86 Q442,74 476,120 Q448,148 386,144 Z" fill="#1b3332" />
          <path d="M394,154 Q478,144 504,218 Q476,296 426,282 Q396,218 394,154 Z" fill="#1b3332" />
          <path d="M482,82 Q632,58 726,126 Q710,196 602,214 Q522,192 482,148 Z" fill="#1b3332" />
          <path d="M668,248 Q748,240 766,298 Q718,326 664,300 Z" fill="#1b3332" />

          {/* Route polyline */}
          {STOPS.map((s, i) => {
            const nxt = STOPS[(i + 1) % STOPS.length];
            const midX = (s.x + nxt.x) / 2;
            const midY = (s.y + nxt.y) / 2 - 28;
            return (
              <path
                key={s.city}
                d={`M${s.x},${s.y} Q${midX},${midY} ${nxt.x},${nxt.y}`}
                stroke={i === segment ? '#f0cf8e' : 'rgba(217,177,102,0.22)'}
                strokeWidth={i === segment ? 2.4 : 1.3}
                strokeDasharray="5 5"
                fill="none"
              />
            );
          })}

          {/* Stop markers */}
          {STOPS.map((s, i) => (
            <g key={s.city} onClick={() => { setSegment(i); setT(0); }} style={{ cursor: 'pointer' }}>
              <circle
                cx={s.x}
                cy={s.y}
                r={i === segment + 1 ? 6 : 4}
                fill={i <= segment ? '#3f9974' : '#f0cf8e'}
              />
              <text
                x={s.x}
                y={s.y - 10}
                textAnchor="middle"
                fill="#c7c1b4"
                fontSize="10"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {s.city}
              </text>
            </g>
          ))}

          {/* Live Santa beacon */}
          <g transform={`translate(${santaX}, ${santaY})`}>
            <circle r="15" fill="rgba(200, 62, 55, 0.28)" />
            <circle r="7.5" fill="#c83e37" stroke="#f6f1e7" strokeWidth="2" />
          </g>
        </svg>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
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
          <p style={{ fontSize: 18, fontFamily: 'var(--font-display)', color: '#f0cf8e' }}>
            {to.city}
          </p>
          <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{to.country}</p>
        </div>
        <div className="control-group">
          <span className="field-label">Route Status</span>
          <p style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 15 }}>
            <Navigation size={15} color="#3f9974" /> On Schedule
          </p>
          <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
            Leg {segment + 1} of {STOPS.length}
          </p>
        </div>
      </div>
    </div>
  );
}
