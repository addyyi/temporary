import { useEffect, useRef, useState } from 'react';
import { Flame, Pause, Play, RotateCcw, Wind } from 'lucide-react';
import { createAmbientNoise, sfx } from '../utils/sound';

const MODES = [
  { id: 'focus', label: 'Focus', mins: 25 },
  { id: 'short', label: 'Short Break', mins: 5 },
  { id: 'long', label: 'Long Break', mins: 15 },
];

export default function CozyFireplace() {
  const canvasRef = useRef(null);
  const fireAudioRef = useRef(null);
  const windAudioRef = useRef(null);

  const [mode, setMode] = useState(MODES[0]);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [fireVol, setFireVol] = useState(0);
  const [windVol, setWindVol] = useState(0);

  // Timer tick
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      if (secondsLeft <= 1) {
        setSecondsLeft(0);
        setRunning(false);
        sfx.catchStar();
      } else {
        setSecondsLeft((s) => s - 1);
      }
    }, 1000);
    return () => clearTimeout(id);
  }, [running, secondsLeft]);

  // Ambient sound cleanup
  useEffect(() => {
    return () => {
      if (fireAudioRef.current) fireAudioRef.current.stop();
      if (windAudioRef.current) windAudioRef.current.stop();
    };
  }, []);

  const updateFireVol = (val) => {
    setFireVol(val);
    if (!fireAudioRef.current && val > 0) {
      fireAudioRef.current = createAmbientNoise('fire');
    }
    if (fireAudioRef.current) fireAudioRef.current.setVolume(val * 0.45);
  };

  const updateWindVol = (val) => {
    setWindVol(val);
    if (!windAudioRef.current && val > 0) {
      windAudioRef.current = createAmbientNoise('wind');
    }
    if (windAudioRef.current) windAudioRef.current.setVolume(val * 0.3);
  };

  // Animated fireplace canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 540;
    const H = 360;

    const embers = Array.from({ length: 24 }, () => ({
      x: W / 2 + (Math.random() - 0.5) * 90,
      y: 255 + Math.random() * 20,
      vy: 28 + Math.random() * 55,
      r: 1.5 + Math.random() * 2.2,
      life: Math.random(),
    }));

    const snow = Array.from({ length: 26 }, () => ({
      x: Math.random() * 116,
      y: Math.random() * 124,
      vy: 18 + Math.random() * 20,
      r: 1 + Math.random() * 1.6,
    }));

    let raf;
    let t = 0;
    const draw = () => {
      t += 0.04;
      ctx.fillStyle = '#140f0c';
      ctx.fillRect(0, 0, W, H);

      // Warm glow across hearth room
      const glow = ctx.createRadialGradient(W / 2, 240, 18, W / 2, 220, 260);
      glow.addColorStop(0, `rgba(232, 118, 46, ${0.32 + Math.sin(t * 2.4) * 0.04})`);
      glow.addColorStop(1, 'rgba(20, 15, 12, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Snowy window on left
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(30, 52, 116, 124, 10);
      ctx.clip();
      ctx.fillStyle = '#0d1b24';
      ctx.fillRect(30, 52, 116, 124);
      ctx.fillStyle = '#dce0da';
      for (const s of snow) {
        s.y += s.vy * 0.016;
        if (s.y > 128) s.y = -4;
        ctx.beginPath();
        ctx.arc(30 + s.x, 52 + s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      ctx.strokeStyle = '#5e3d28';
      ctx.lineWidth = 6;
      ctx.strokeRect(30, 52, 116, 124);
      ctx.beginPath();
      ctx.moveTo(88, 52);
      ctx.lineTo(88, 176);
      ctx.moveTo(30, 114);
      ctx.lineTo(146, 114);
      ctx.stroke();

      // Fireplace mantle
      ctx.fillStyle = '#2e221b';
      ctx.fillRect(178, 130, 244, 210);
      ctx.fillStyle = '#543828';
      ctx.beginPath();
      ctx.roundRect(162, 118, 276, 20, 6);
      ctx.fill();

      // Firebox arch
      ctx.fillStyle = '#0d0907';
      ctx.beginPath();
      ctx.moveTo(212, 340);
      ctx.lineTo(212, 224);
      ctx.quadraticCurveTo(300, 152, 388, 224);
      ctx.lineTo(388, 340);
      ctx.closePath();
      ctx.fill();

      // Flickering flames
      const sway = Math.sin(t * 3.1) * 7;
      ctx.fillStyle = '#d95324';
      ctx.beginPath();
      ctx.moveTo(248, 304);
      ctx.quadraticCurveTo(256, 234, 300 + sway, 198 + Math.sin(t * 4) * 8);
      ctx.quadraticCurveTo(344, 238, 352, 304);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#f0a642';
      ctx.beginPath();
      ctx.moveTo(268, 304);
      ctx.quadraticCurveTo(278, 250, 300 - sway * 0.5, 224 + Math.cos(t * 5) * 6);
      ctx.quadraticCurveTo(324, 252, 332, 304);
      ctx.closePath();
      ctx.fill();

      // Logs
      ctx.fillStyle = '#472a19';
      ctx.beginPath();
      ctx.roundRect(244, 290, 112, 20, 10);
      ctx.fill();
      ctx.fillStyle = '#331d10';
      ctx.beginPath();
      ctx.roundRect(256, 302, 88, 18, 9);
      ctx.fill();

      // Embers
      for (const e of embers) {
        e.life += 0.014;
        if (e.life > 1) {
          e.life = 0;
          e.x = 300 + (Math.random() - 0.5) * 76;
          e.y = 285;
        }
        ctx.fillStyle = `rgba(240, 207, 142, ${(1 - e.life) * 0.9})`;
        ctx.beginPath();
        ctx.arc(e.x + Math.sin(t * 2 + e.r) * 8, e.y - e.life * 95, e.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="experience-panel">
      <div className="split-layout">
        <div
          style={{
            borderRadius: 18,
            overflow: 'hidden',
            border: '1px solid var(--border-subtle)',
            background: '#140f0c',
          }}
        >
          <canvas ref={canvasRef} width={540} height={360} style={{ width: '100%', display: 'block' }} />
        </div>

        <div className="controls-stack">
          <div className="control-group" style={{ textAlign: 'center' }}>
            <div className="tabs" style={{ marginBottom: 16 }}>
              {MODES.map((m) => (
                <button
                  key={m.id}
                  className={`tab-btn ${mode.id === m.id ? 'active' : ''}`}
                  onClick={() => {
                    sfx.click();
                    setMode(m);
                    setRunning(false);
                    setSecondsLeft(m.mins * 60);
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 48,
                fontWeight: 600,
                color: '#f0cf8e',
                letterSpacing: '-0.03em',
                marginBottom: 16,
              }}
            >
              {mm}:{ss}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  sfx.click();
                  setRunning((r) => !r);
                }}
              >
                {running ? <Pause size={15} /> : <Play size={15} />}
                {running ? 'Pause' : 'Start'}
              </button>
              <button
                className="btn btn-ghost"
                onClick={() => {
                  sfx.click();
                  setRunning(false);
                  setSecondsLeft(mode.mins * 60);
                }}
              >
                <RotateCcw size={15} />
              </button>
            </div>
          </div>

          <div className="control-group" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <span className="field-label">Ambient Sound Mixer</span>
            <label style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13.5 }}>
              <Flame size={16} color="#e8762e" />
              <span style={{ width: 90 }}>Crackling Fire</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={fireVol}
                onChange={(e) => updateFireVol(parseFloat(e.target.value))}
                style={{ flex: 1, accentColor: '#d9b166' }}
              />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13.5 }}>
              <Wind size={16} color="#a6c4c2" />
              <span style={{ width: 90 }}>Winter Wind</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={windVol}
                onChange={(e) => updateWindVol(parseFloat(e.target.value))}
                style={{ flex: 1, accentColor: '#d9b166' }}
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
