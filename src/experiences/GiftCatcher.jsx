import { useEffect, useRef, useState, useCallback } from 'react';
import { Pause, Play, RotateCcw, Shield, Trophy } from 'lucide-react';
import { sfx } from '../utils/sound';
import { getBestScore, saveBestScore, unlockAchievement } from '../utils/storage';

const W = 840;
const H = 480;

const DIFFICULTIES = [
  { id: 'cozy', label: 'Cozy', speedMult: 0.78, coalRate: 0.14 },
  { id: 'standard', label: 'Standard', speedMult: 1.0, coalRate: 0.22 },
  { id: 'blizzard', label: 'Blizzard', speedMult: 1.32, coalRate: 0.29 },
];

export default function GiftCatcher({ onScoreChange }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    running: false,
    paused: false,
    score: 0,
    lives: 3,
    combo: 0,
    sleighX: W / 2,
    targetX: W / 2,
    items: [],
    particles: [],
    popups: [],
    spawnTimer: 0,
    speed: 1,
    shake: 0,
    shieldTime: 0,
    magnetTime: 0,
    slowTime: 0,
    keys: { left: false, right: false },
    diff: DIFFICULTIES[1],
  });

  const [diff, setDiff] = useState(DIFFICULTIES[1]);
  const [ui, setUi] = useState({
    status: 'idle',
    paused: false,
    score: 0,
    lives: 3,
    combo: 0,
    shield: 0,
    magnet: 0,
    slow: 0,
    best: getBestScore('gift-catcher') || 0,
    newRecord: false,
  });

  const selectDiff = (d) => {
    sfx.click();
    setDiff(d);
    stateRef.current.diff = d;
  };

  const spawnItem = (st) => {
    const roll = Math.random();
    let type = 'gift';
    if (roll < st.diff.coalRate + Math.min(st.score / 2800, 0.15)) type = 'coal';
    else if (roll > 0.94) type = 'shield';
    else if (roll > 0.89) type = 'magnet';
    else if (roll > 0.84) type = 'slow';
    else if (roll > 0.74) type = 'star';

    const colors = ['#c83e37', '#2d6f55', '#d9b166', '#4a6b8a'];
    st.items.push({
      x: 42 + Math.random() * (W - 84),
      y: -30,
      vy: (155 + Math.random() * 80) * st.speed * st.diff.speedMult,
      rot: (Math.random() - 0.5) * 0.4,
      vrot: (Math.random() - 0.5) * 1.4,
      type,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: type === 'star' ? 20 : 28,
    });
  };

  const burst = (st, x, y, color, count = 10) => {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const spd = 65 + Math.random() * 140;
      st.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 30,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
        color,
        r: 2 + Math.random() * 3,
      });
    }
  };

  const addPopup = (st, x, y, text, color = '#f0cf8e') => {
    st.popups.push({ x, y, text, color, life: 0.9 });
  };

  const startGame = useCallback(() => {
    sfx.click();
    const st = stateRef.current;
    st.running = true;
    st.paused = false;
    st.score = 0;
    st.lives = 3;
    st.combo = 0;
    st.sleighX = W / 2;
    st.targetX = W / 2;
    st.items = [];
    st.particles = [];
    st.popups = [];
    st.spawnTimer = 0.2;
    st.speed = 1;
    st.shake = 0;
    st.shieldTime = 0;
    st.magnetTime = 0;
    st.slowTime = 0;
    st.diff = diff;
    setUi((prev) => ({
      ...prev,
      status: 'playing',
      paused: false,
      score: 0,
      lives: 3,
      combo: 0,
      shield: 0,
      magnet: 0,
      slow: 0,
      newRecord: false,
    }));
  }, [diff]);

  const togglePause = useCallback(() => {
    const st = stateRef.current;
    if (!st.running) return;
    st.paused = !st.paused;
    sfx.click();
    setUi((p) => ({ ...p, paused: st.paused }));
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') stateRef.current.keys.left = true;
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') stateRef.current.keys.right = true;
      if (e.key.toLowerCase() === 'p') togglePause();
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') stateRef.current.keys.left = false;
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') stateRef.current.keys.right = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [togglePause]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const bgStars = Array.from({ length: 48 }, () => ({
      x: Math.random() * W,
      y: Math.random() * (H - 120),
      r: Math.random() * 1.6 + 0.5,
      a: Math.random() * 0.6 + 0.2,
    }));

    let raf;
    let last = performance.now();

    const drawSleigh = (x, y, hasShield) => {
      ctx.save();
      ctx.translate(x, y);

      if (hasShield) {
        ctx.strokeStyle = 'rgba(116, 204, 244, 0.72)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 6, 62, Math.PI, 0);
        ctx.stroke();
      }

      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath();
      ctx.ellipse(0, 26, 56, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#d9b166';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-48, 22);
      ctx.lineTo(42, 22);
      ctx.quadraticCurveTo(58, 22, 60, 8);
      ctx.stroke();

      ctx.fillStyle = '#c83e37';
      ctx.beginPath();
      ctx.moveTo(-48, -6);
      ctx.lineTo(44, -6);
      ctx.quadraticCurveTo(50, -6, 52, 10);
      ctx.lineTo(40, 18);
      ctx.lineTo(-42, 18);
      ctx.quadraticCurveTo(-54, 18, -52, 2);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#f0cf8e';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-46, -2);
      ctx.lineTo(42, -2);
      ctx.stroke();

      ctx.fillStyle = '#2d6f55';
      ctx.beginPath();
      ctx.arc(-20, -8, 12, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#f0cf8e';
      ctx.beginPath();
      ctx.arc(10, -7, 8, Math.PI, 0);
      ctx.fill();
      ctx.restore();
    };

    const drawItem = (it) => {
      ctx.save();
      ctx.translate(it.x, it.y);
      ctx.rotate(it.rot);
      if (it.type === 'gift') {
        const s = it.size;
        ctx.fillStyle = it.color;
        ctx.beginPath();
        ctx.roundRect(-s / 2, -s / 2, s, s, 5);
        ctx.fill();
        ctx.fillStyle = '#f0cf8e';
        ctx.fillRect(-3.5, -s / 2, 7, s);
        ctx.fillRect(-s / 2, -3.5, s, 7);
        ctx.beginPath();
        ctx.arc(-5, -s / 2, 4, 0, Math.PI * 2);
        ctx.arc(5, -s / 2, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (it.type === 'star') {
        ctx.fillStyle = '#f0cf8e';
        ctx.shadowColor = 'rgba(240, 207, 142, 0.7)';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
          const inner = outer + Math.PI / 5;
          ctx.lineTo(Math.cos(outer) * 16, Math.sin(outer) * 16);
          ctx.lineTo(Math.cos(inner) * 7, Math.sin(inner) * 7);
        }
        ctx.closePath();
        ctx.fill();
      } else if (it.type === 'shield' || it.type === 'magnet' || it.type === 'slow') {
        const badgeColor =
          it.type === 'shield' ? '#49a8d8' : it.type === 'magnet' ? '#e58e49' : '#7ac29e';
        const glyph = it.type === 'shield' ? 'S' : it.type === 'magnet' ? 'M' : '❄';
        ctx.fillStyle = badgeColor;
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fff9f0';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#0f1614';
        ctx.font = '700 13px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(glyph, 0, 1);
      } else {
        ctx.fillStyle = '#252627';
        ctx.strokeStyle = '#6c7274';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ff6b5f';
        ctx.beginPath();
        ctx.arc(-4, -3, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const st = stateRef.current;

      ctx.save();
      if (st.shake > 0) {
        st.shake = Math.max(0, st.shake - dt * 2.5);
        ctx.translate(
          (Math.random() - 0.5) * st.shake * 14,
          (Math.random() - 0.5) * st.shake * 10
        );
      }

      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#0a1418');
      sky.addColorStop(0.72, '#132528');
      sky.addColorStop(1, '#1a2f2e');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = '#f4ebd4';
      ctx.beginPath();
      ctx.arc(W - 96, 74, 30, 0, Math.PI * 2);
      ctx.fill();

      for (const s of bgStars) {
        ctx.fillStyle = `rgba(246, 241, 231, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#182b2d';
      ctx.beginPath();
      ctx.moveTo(0, H - 72);
      ctx.quadraticCurveTo(W * 0.25, H - 118, W * 0.55, H - 76);
      ctx.quadraticCurveTo(W * 0.82, H - 46, W, H - 84);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#dce0da';
      ctx.beginPath();
      ctx.moveTo(0, H - 36);
      ctx.quadraticCurveTo(W * 0.5, H - 56, W, H - 34);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      if (st.running && !st.paused) {
        if (st.keys.left) st.targetX -= 490 * dt;
        if (st.keys.right) st.targetX += 490 * dt;
        st.targetX = Math.max(60, Math.min(W - 60, st.targetX));
        st.sleighX += (st.targetX - st.sleighX) * Math.min(1, dt * 15);

        st.shieldTime = Math.max(0, st.shieldTime - dt);
        st.magnetTime = Math.max(0, st.magnetTime - dt);
        st.slowTime = Math.max(0, st.slowTime - dt);

        const slowFactor = st.slowTime > 0 ? 0.52 : 1;
        st.speed = 1 + Math.min(st.score / 600, 1.35);
        st.spawnTimer -= dt * slowFactor;
        if (st.spawnTimer <= 0) {
          spawnItem(st);
          st.spawnTimer = Math.max(0.36, 0.88 - st.score * 0.0011);
        }

        const sleighY = H - 62;
        for (let i = st.items.length - 1; i >= 0; i--) {
          const it = st.items[i];
          it.y += it.vy * dt * slowFactor;
          it.rot += it.vrot * dt;

          // Magnet pulls good items toward the sleigh
          if (st.magnetTime > 0 && it.type !== 'coal' && it.y > 120) {
            it.x += (st.sleighX - it.x) * Math.min(1, dt * 5.2);
          }

          const caught =
            it.y >= sleighY - 24 &&
            it.y <= sleighY + 26 &&
            Math.abs(it.x - st.sleighX) <= 60;

          if (caught) {
            if (it.type === 'coal') {
              if (st.shieldTime > 0) {
                st.shieldTime = 0;
                sfx.chime();
                addPopup(st, it.x, it.y - 10, 'BLOCKED!', '#74ccf4');
                burst(st, it.x, it.y, '#74ccf4', 12);
              } else {
                sfx.boom();
                st.shake = 0.8;
                st.lives -= 1;
                st.combo = 0;
                addPopup(st, it.x, it.y - 10, '-1 LIFE', '#ff8b80');
                burst(st, it.x, it.y, '#ff6b5f', 16);
                if (st.lives <= 0) {
                  st.running = false;
                  const isNew = saveBestScore('gift-catcher', st.score);
                  if (st.score >= 150) unlockAchievement('catcher_150');
                  if (isNew && onScoreChange) onScoreChange();
                  setUi({
                    status: 'over',
                    paused: false,
                    score: st.score,
                    lives: 0,
                    combo: 0,
                    shield: 0,
                    magnet: 0,
                    slow: 0,
                    best: Math.max(getBestScore('gift-catcher') || 0, st.score),
                    newRecord: isNew && st.score > 0,
                  });
                }
              }
            } else if (it.type === 'shield') {
              st.shieldTime = 8;
              sfx.catchStar();
              addPopup(st, it.x, it.y - 12, 'SHIELD 8s', '#74ccf4');
              burst(st, it.x, it.y, '#74ccf4', 12);
            } else if (it.type === 'magnet') {
              st.magnetTime = 6;
              sfx.catchStar();
              addPopup(st, it.x, it.y - 12, 'MAGNET 6s', '#f2a462');
              burst(st, it.x, it.y, '#f2a462', 12);
            } else if (it.type === 'slow') {
              st.slowTime = 5;
              sfx.catchStar();
              addPopup(st, it.x, it.y - 12, 'SLOW-MO 5s', '#7ac29e');
              burst(st, it.x, it.y, '#7ac29e', 12);
            } else {
              st.combo += 1;
              const mult = Math.min(4, 1 + Math.floor(st.combo / 4));
              const pts = (it.type === 'star' ? 35 : 10) * mult;
              st.score += pts;
              if (it.type === 'star') {
                sfx.catchStar();
                burst(st, it.x, it.y, '#f0cf8e', 16);
                addPopup(st, it.x, it.y - 12, `+${pts}`, '#f0cf8e');
              } else {
                sfx.catchGift();
                burst(st, it.x, it.y, it.color, 10);
                addPopup(st, it.x, it.y - 10, mult > 1 ? `+${pts} (${mult}x)` : `+${pts}`, '#f6f1e7');
              }
            }
            st.items.splice(i, 1);
            setUi((p) => ({
              ...p,
              score: st.score,
              lives: st.lives,
              combo: st.combo,
              shield: Math.ceil(st.shieldTime),
              magnet: Math.ceil(st.magnetTime),
              slow: Math.ceil(st.slowTime),
            }));
            continue;
          }

          if (it.y > H + 34) {
            if (it.type === 'gift') {
              st.combo = 0;
              setUi((p) => ({ ...p, combo: 0 }));
            }
            st.items.splice(i, 1);
          }
        }
      }

      for (const it of st.items) drawItem(it);
      drawSleigh(st.sleighX, H - 62, st.shieldTime > 0);

      for (let i = st.particles.length - 1; i >= 0; i--) {
        const p = st.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 220 * dt;
        p.life -= dt;
        if (p.life <= 0) {
          st.particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Floating score popups
      ctx.font = '700 14px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (let i = st.popups.length - 1; i >= 0; i--) {
        const pop = st.popups[i];
        pop.y -= 48 * dt;
        pop.life -= dt;
        if (pop.life <= 0) {
          st.popups.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.min(1, pop.life * 1.4);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.globalAlpha = 1;
      }

      ctx.restore();
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [onScoreChange]);

  const handlePointerMove = (e) => {
    if (!stateRef.current.running || stateRef.current.paused) return;
    const rect = canvasRef.current.getBoundingClientRect();
    stateRef.current.targetX = ((e.clientX - rect.left) / rect.width) * W;
  };

  return (
    <div className="experience-panel">
      <div className="hud-bar">
        <div className="hud-pills">
          <div className="hud-pill gold">
            <span>Score</span> {ui.score}
          </div>
          <div className="hud-pill crimson">
            <span>Lives</span> {'●'.repeat(ui.lives)}{'○'.repeat(Math.max(0, 3 - ui.lives))}
          </div>
          <div className="hud-pill">
            <span>Combo</span> {ui.combo}x
          </div>
          <div className="hud-pill">
            <Trophy size={13} color="#d9b166" />
            <span>Best</span> {ui.best}
          </div>
          {ui.shield > 0 && (
            <div className="hud-pill" style={{ color: '#74ccf4' }}>
              <Shield size={13} /> {ui.shield}s
            </div>
          )}
          {ui.magnet > 0 && (
            <div className="hud-pill" style={{ color: '#f2a462' }}>
              Magnet {ui.magnet}s
            </div>
          )}
          {ui.slow > 0 && (
            <div className="hud-pill" style={{ color: '#7ac29e' }}>
              Slow {ui.slow}s
            </div>
          )}
        </div>
        {ui.status === 'playing' && (
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-ghost btn-sm" onClick={togglePause}>
              {ui.paused ? <Play size={14} /> : <Pause size={14} />} {ui.paused ? 'Resume' : 'Pause'}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={startGame}>
              <RotateCcw size={14} /> Restart
            </button>
          </div>
        )}
      </div>

      <div className="canvas-stage" onPointerMove={handlePointerMove}>
        <canvas ref={canvasRef} width={W} height={H} />
        {(ui.status !== 'playing' || ui.paused) && (
          <div className="canvas-overlay">
            {ui.paused ? (
              <>
                <h3>Game Paused</h3>
                <p>Catch your breath — press P or click Resume to continue.</p>
                <button className="btn btn-gold" onClick={togglePause}>
                  <Play size={16} /> Resume
                </button>
              </>
            ) : ui.status === 'idle' ? (
              <>
                <h3>Catch the Holiday Drop</h3>
                <p>
                  Grab gifts & stars, dodge coal, and collect power-ups: <strong>Shield (S)</strong>,{' '}
                  <strong>Magnet (M)</strong> & <strong>Slow-Mo (❄)</strong>.
                </p>
                <div className="tabs" style={{ margin: '6px 0 8px' }}>
                  {DIFFICULTIES.map((d) => (
                    <button
                      key={d.id}
                      className={`tab-btn ${diff.id === d.id ? 'active' : ''}`}
                      onClick={() => selectDiff(d)}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
                <button className="btn btn-primary" onClick={startGame}>
                  <Play size={16} /> Start Game
                </button>
              </>
            ) : (
              <>
                <h3>{ui.newRecord ? 'New High Score!' : 'Sleigh Full!'}</h3>
                <p>
                  You scored <strong style={{ color: '#f0cf8e' }}>{ui.score}</strong> points on{' '}
                  <strong>{diff.label}</strong> mode.
                </p>
                <button className="btn btn-gold" onClick={startGame}>
                  <RotateCcw size={16} /> Play Again
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
