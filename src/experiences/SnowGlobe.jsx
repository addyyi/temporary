import { useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { sfx } from '../utils/sound';

const SCENES = [
  { id: 'cabin', label: 'Alpine Cabin' },
  { id: 'snowman', label: 'Snowman' },
  { id: 'pines', label: 'Pine Grove' },
];

const SKIES = [
  { id: 'night', label: 'Starry Night', top: '#0c1c28', bottom: '#233b4a' },
  { id: 'aurora', label: 'Aurora', top: '#0a1f1c', bottom: '#1f5a4a' },
  { id: 'twilight', label: 'Warm Dusk', top: '#2b1d21', bottom: '#68443d' },
];

export default function SnowGlobe() {
  const canvasRef = useRef(null);
  const shakeRef = useRef(0);
  const flakesRef = useRef([]);

  useEffect(() => {
    if (flakesRef.current.length === 0) {
      flakesRef.current = Array.from({ length: 95 }, () => ({
        x: (Math.random() - 0.5) * 260,
        y: (Math.random() - 0.5) * 240,
        vx: (Math.random() - 0.5) * 16,
        vy: 18 + Math.random() * 28,
        r: 1.4 + Math.random() * 2.4,
      }));
    }
  }, []);

  const [scene, setScene] = useState('cabin');
  const [sky, setSky] = useState(SKIES[0]);
  const [caption, setCaption] = useState('North Pole · 2026');

  const triggerShake = () => {
    sfx.shake();
    shakeRef.current = 1.0;
    for (const f of flakesRef.current) {
      f.vx = (Math.random() - 0.5) * 280;
      f.vy = -120 - Math.random() * 190;
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 520;
    const H = 480;
    const cx = W / 2;
    const cy = 212;
    const R = 162;

    let raf;
    let last = performance.now();

    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, W, H);

      shakeRef.current = Math.max(0, shakeRef.current - dt * 1.9);
      const jx = Math.sin(now * 0.05) * shakeRef.current * 14;
      const jy = Math.cos(now * 0.04) * shakeRef.current * 5;

      ctx.save();
      ctx.translate(jx, jy);

      // Soft ambient shadow under base
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.ellipse(cx, 424, 134, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Clip to globe sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      const grad = ctx.createLinearGradient(0, cy - R, 0, cy + R);
      grad.addColorStop(0, sky.top);
      grad.addColorStop(1, sky.bottom);
      ctx.fillStyle = grad;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Moon
      ctx.fillStyle = 'rgba(246, 240, 222, 0.88)';
      ctx.beginPath();
      ctx.arc(cx + 76, cy - 82, 24, 0, Math.PI * 2);
      ctx.fill();

      // Snowy ground
      ctx.fillStyle = '#ece8df';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 124, 178, 76, 0, 0, Math.PI * 2);
      ctx.fill();

      // Scene content
      if (scene === 'cabin') {
        ctx.fillStyle = '#6c422c';
        ctx.fillRect(cx - 48, cy + 28, 96, 56);
        ctx.fillStyle = '#472a1c';
        ctx.beginPath();
        ctx.moveTo(cx - 60, cy + 32);
        ctx.lineTo(cx, cy - 18);
        ctx.lineTo(cx + 60, cy + 32);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#f2ede3';
        ctx.beginPath();
        ctx.moveTo(cx - 60, cy + 32);
        ctx.lineTo(cx, cy - 18);
        ctx.lineTo(cx + 60, cy + 32);
        ctx.lineTo(cx + 46, cy + 36);
        ctx.lineTo(cx, cy - 2);
        ctx.lineTo(cx - 46, cy + 36);
        ctx.closePath();
        ctx.fill();
        // Glowing windows
        ctx.fillStyle = '#f0cf8e';
        ctx.fillRect(cx - 32, cy + 44, 20, 20);
        ctx.fillRect(cx + 12, cy + 44, 20, 20);
        // Side pine
        ctx.fillStyle = '#235c45';
        ctx.beginPath();
        ctx.moveTo(cx - 88, cy + 12);
        ctx.lineTo(cx - 114, cy + 84);
        ctx.lineTo(cx - 62, cy + 84);
        ctx.closePath();
        ctx.fill();
      } else if (scene === 'snowman') {
        ctx.fillStyle = '#f8f6f0';
        ctx.beginPath();
        ctx.arc(cx, cy + 72, 34, 0, Math.PI * 2);
        ctx.arc(cx, cy + 26, 25, 0, Math.PI * 2);
        ctx.arc(cx, cy - 12, 18, 0, Math.PI * 2);
        ctx.fill();
        // Scarf
        ctx.fillStyle = '#c83e37';
        ctx.fillRect(cx - 18, cy + 2, 36, 9);
        ctx.fillRect(cx + 6, cy + 6, 8, 26);
        // Hat
        ctx.fillStyle = '#1b2022';
        ctx.fillRect(cx - 20, cy - 28, 40, 6);
        ctx.fillRect(cx - 12, cy - 52, 24, 24);
        // Nose & eyes
        ctx.fillStyle = '#d96f2e';
        ctx.beginPath();
        ctx.moveTo(cx, cy - 12);
        ctx.lineTo(cx + 18, cy - 8);
        ctx.lineTo(cx, cy - 5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1b2022';
        ctx.beginPath();
        ctx.arc(cx - 6, cy - 16, 2.4, 0, Math.PI * 2);
        ctx.arc(cx + 6, cy - 16, 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Pine grove
        [
          { x: cx - 64, y: cy + 86, s: 0.85 },
          { x: cx + 62, y: cy + 88, s: 0.9 },
          { x: cx, y: cy + 82, s: 1.2 },
        ].forEach((t) => {
          ctx.fillStyle = '#1d523c';
          ctx.beginPath();
          ctx.moveTo(t.x, t.y - 94 * t.s);
          ctx.lineTo(t.x - 42 * t.s, t.y);
          ctx.lineTo(t.x + 42 * t.s, t.y);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#ece8de';
          ctx.beginPath();
          ctx.moveTo(t.x, t.y - 94 * t.s);
          ctx.lineTo(t.x - 16 * t.s, t.y - 58 * t.s);
          ctx.lineTo(t.x + 16 * t.s, t.y - 58 * t.s);
          ctx.closePath();
          ctx.fill();
        });
      }

      // Swirling snow physics inside sphere
      ctx.fillStyle = '#ffffff';
      for (const f of flakesRef.current) {
        f.vy += 45 * dt;
        f.vy = Math.min(f.vy, 38 + f.r * 9);
        f.vx *= 0.985;
        f.x += f.vx * dt;
        f.y += f.vy * dt;

        const dist = Math.hypot(f.x, f.y);
        if (dist > R - 6) {
          if (f.y > 0) {
            f.y = -R + 14 + Math.random() * 40;
            f.x = (Math.random() - 0.5) * R * 1.4;
          } else {
            f.vx = -f.vx * 0.5;
          }
        }
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(cx + f.x, cy + f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // Glass rim & highlight
      ctx.strokeStyle = 'rgba(246, 241, 231, 0.34)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, R - 20, Math.PI * 1.08, Math.PI * 1.42);
      ctx.stroke();

      // Walnut base + brass plaque
      const baseGrad = ctx.createLinearGradient(cx - 120, 0, cx + 120, 0);
      baseGrad.addColorStop(0, '#3e271a');
      baseGrad.addColorStop(0.5, '#6d4730');
      baseGrad.addColorStop(1, '#362116');
      ctx.fillStyle = baseGrad;
      ctx.beginPath();
      ctx.moveTo(cx - 110, 344);
      ctx.lineTo(cx + 110, 344);
      ctx.lineTo(cx + 132, 414);
      ctx.quadraticCurveTo(cx, 430, cx - 132, 414);
      ctx.closePath();
      ctx.fill();

      // Brass plaque
      ctx.fillStyle = '#d9b166';
      ctx.beginPath();
      ctx.roundRect(cx - 78, 368, 156, 30, 8);
      ctx.fill();
      ctx.fillStyle = '#1b1610';
      ctx.font = '600 13px "Fraunces", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(caption || 'Noel 2026', cx, 388);

      ctx.restore();
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [scene, sky, caption]);

  return (
    <div className="experience-panel">
      <div className="split-layout">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <canvas
            ref={canvasRef}
            width={520}
            height={480}
            onClick={triggerShake}
            style={{ width: '100%', maxWidth: 460, height: 'auto', cursor: 'pointer' }}
          />
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
            Click the globe (or button) to shake up the snowstorm.
          </p>
        </div>

        <div className="controls-stack">
          <div className="control-group">
            <span className="field-label">Miniature scene</span>
            <div className="swatch-row">
              {SCENES.map((s) => (
                <button
                  key={s.id}
                  className={`swatch-btn ${scene === s.id ? 'active' : ''}`}
                  onClick={() => {
                    sfx.click();
                    setScene(s.id);
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <span className="field-label">Sky atmosphere</span>
            <div className="swatch-row">
              {SKIES.map((k) => (
                <button
                  key={k.id}
                  className={`swatch-btn ${sky.id === k.id ? 'active' : ''}`}
                  onClick={() => {
                    sfx.click();
                    setSky(k);
                  }}
                >
                  <span className="color-dot" style={{ background: k.bottom }} />
                  {k.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label className="field-label" htmlFor="plaque-text">
              Brass plaque engraving
            </label>
            <input
              id="plaque-text"
              className="text-input"
              maxLength={22}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
          </div>

          <button className="btn btn-gold" onClick={triggerShake}>
            <RefreshCw size={16} /> Shake Globe
          </button>
        </div>
      </div>
    </div>
  );
}
