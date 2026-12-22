import { useEffect, useRef, useState, useCallback } from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';
import { sfx } from '../utils/sound';
import { getBestScore, saveBestScore, unlockAchievement } from '../utils/storage';

const W = 840;
const H = 440;
const ROUTE_DIST = 14000;

export default function RooftopDelivery({ onScoreChange }) {
  const canvasRef = useRef(null);
  const stRef = useRef({
    running: false,
    score: 0,
    delivered: 0,
    streak: 0,
    speed: 255,
    santaY: 130,
    santaVy: 0,
    roofs: [],
    gifts: [],
    particles: [],
    popups: [],
    dist: 0,
  });

  const [ui, setUi] = useState({
    status: 'idle',
    score: 0,
    delivered: 0,
    streak: 0,
    progress: 0,
    best: getBestScore('rooftop-delivery') || 0,
    newRecord: false,
  });

  const makeRoof = (startX) => {
    const width = 200 + Math.random() * 140;
    const y = 260 + Math.random() * 72;
    const chimneyX = startX + 60 + Math.random() * (width - 120);
    return {
      x: startX,
      w: width,
      y,
      chimneyX,
      chimneyW: 42,
      golden: Math.random() > 0.72,
      lit: false,
      windows: Math.floor(width / 55),
    };
  };

  const resetAndStart = useCallback(() => {
    sfx.click();
    const st = stRef.current;
    st.running = true;
    st.score = 0;
    st.delivered = 0;
    st.streak = 0;
    st.speed = 255;
    st.santaY = 120;
    st.santaVy = 0;
    st.gifts = [];
    st.particles = [];
    st.popups = [];
    st.dist = 0;
    st.roofs = [makeRoof(60), makeRoof(380), makeRoof(710)];
    setUi((p) => ({
      ...p,
      status: 'playing',
      score: 0,
      delivered: 0,
      streak: 0,
      progress: 0,
      newRecord: false,
    }));
  }, []);

  const dropGift = useCallback(() => {
    const st = stRef.current;
    if (!st.running || st.gifts.length > 3) return;
    sfx.dropGift();
    st.gifts.push({
      x: 150,
      y: st.santaY + 18,
      vy: 60,
      vx: st.speed * 0.25,
      color: ['#c83e37', '#2d6f55', '#d9b166'][Math.floor(Math.random() * 3)],
      hit: false,
    });
  }, []);

  const boostUp = useCallback(() => {
    const st = stRef.current;
    if (!st.running) return;
    sfx.jump();
    st.santaVy = -268;
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (!stRef.current.running) return;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        boostUp();
      }
      if (e.code === 'Space' || e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        dropGift();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [boostUp, dropGift]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const stars = Array.from({ length: 50 }, () => ({
      x: Math.random() * W,
      y: Math.random() * 240,
      r: Math.random() * 1.6 + 0.4,
      s: Math.random() * 0.4 + 0.2,
    }));

    let raf;
    let last = performance.now();

    const burst = (st, x, y, color) => {
      for (let i = 0; i < 14; i++) {
        st.particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 190,
          vy: -60 - Math.random() * 140,
          life: 0.5 + Math.random() * 0.3,
          color,
        });
      }
    };

    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const st = stRef.current;

      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#091117');
      grad.addColorStop(0.7, '#14232c');
      grad.addColorStop(1, '#1b2c2d');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = '#f2e8cf';
      ctx.beginPath();
      ctx.arc(690, 74, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0d1921';
      ctx.beginPath();
      ctx.arc(700, 66, 25, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f6f1e7';
      for (const s of stars) {
        if (st.running) {
          s.x -= st.speed * 0.08 * s.s * dt;
          if (s.x < 0) s.x = W;
        }
        ctx.globalAlpha = 0.3 + s.s * 0.7;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (st.running) {
        st.dist += st.speed * dt;
        st.speed = 255 + Math.min(185, st.delivered * 9);

        st.santaVy += 560 * dt;
        st.santaY += st.santaVy * dt;
        if (st.santaY < 46) {
          st.santaY = 46;
          st.santaVy = 0;
        }
        if (st.santaY > H - 150) {
          st.santaY = H - 150;
          st.santaVy = -80;
        }

        for (const r of st.roofs) {
          r.x -= st.speed * dt;
          r.chimneyX -= st.speed * dt;
        }
        if (st.roofs.length && st.roofs[0].x + st.roofs[0].w < -80) {
          const missed = !st.roofs[0].lit;
          if (missed && st.streak > 0) st.streak = 0;
          const lastRoof = st.roofs[st.roofs.length - 1];
          const gap = 85 + Math.random() * 80;
          st.roofs.shift();
          st.roofs.push(makeRoof(lastRoof.x + lastRoof.w + gap));
        }

        for (let i = st.gifts.length - 1; i >= 0; i--) {
          const g = st.gifts[i];
          g.vy += 680 * dt;
          g.x += g.vx * dt;
          g.y += g.vy * dt;

          for (const r of st.roofs) {
            if (
              !r.lit &&
              g.x >= r.chimneyX - 10 &&
              g.x <= r.chimneyX + r.chimneyW + 10 &&
              g.y >= r.y - 36 &&
              g.y <= r.y + 12
            ) {
              r.lit = true;
              g.hit = true;
              st.delivered += 1;
              st.streak += 1;
              const basePts = r.golden ? 120 : 50;
              const pts = basePts + Math.min(4, st.streak - 1) * 15;
              st.score += pts;
              sfx.catchStar();
              burst(st, r.chimneyX + r.chimneyW / 2, r.y - 28, r.golden ? '#f0cf8e' : '#7ac29e');
              st.popups.push({
                x: r.chimneyX + r.chimneyW / 2,
                y: r.y - 44,
                text: r.golden ? `GOLD +${pts}!` : `+${pts}`,
                color: r.golden ? '#f0cf8e' : '#f6f1e7',
                life: 0.9,
              });
              setUi((p) => ({
                ...p,
                score: st.score,
                delivered: st.delivered,
                streak: st.streak,
                progress: Math.min(100, Math.round((st.dist / ROUTE_DIST) * 100)),
              }));
            }
          }
          if (g.hit || g.y > H + 30) st.gifts.splice(i, 1);
        }

        if (Math.random() < 0.08) {
          setUi((p) => ({
            ...p,
            progress: Math.min(100, Math.round((st.dist / ROUTE_DIST) * 100)),
          }));
        }
      }

      for (const r of st.roofs) {
        ctx.fillStyle = r.lit ? '#4c6d56' : r.golden ? '#b78936' : '#7b352f';
        ctx.fillRect(r.chimneyX, r.y - 34, r.chimneyW, 38);
        ctx.fillStyle = '#ece8df';
        ctx.fillRect(r.chimneyX - 4, r.y - 38, r.chimneyW + 8, 8);
        if (!r.lit) {
          ctx.strokeStyle = r.golden ? 'rgba(240, 207, 142, 0.9)' : 'rgba(240, 207, 142, 0.45)';
          ctx.lineWidth = r.golden ? 2.5 : 1.8;
          ctx.beginPath();
          ctx.arc(r.chimneyX + r.chimneyW / 2, r.y - 45, 6 + Math.sin(now * 0.008) * 2, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = '#182428';
        ctx.fillRect(r.x, r.y, r.w, H - r.y);
        ctx.fillStyle = '#ece8de';
        ctx.beginPath();
        ctx.roundRect(r.x - 10, r.y - 8, r.w + 20, 16, 8);
        ctx.fill();

        for (let i = 0; i < r.windows; i++) {
          ctx.fillStyle = r.lit ? '#f0cf8e' : 'rgba(217, 177, 102, 0.42)';
          ctx.fillRect(r.x + 22 + i * 50, r.y + 32, 22, 30);
        }
      }

      for (const g of st.gifts) {
        ctx.fillStyle = g.color;
        ctx.fillRect(g.x - 10, g.y - 10, 20, 20);
        ctx.fillStyle = '#f0cf8e';
        ctx.fillRect(g.x - 2.5, g.y - 10, 5, 20);
        ctx.fillRect(g.x - 10, g.y - 2.5, 20, 5);
      }

      // Sleigh + tiny reindeer lead silhouette
      ctx.save();
      ctx.translate(148, st.santaY);
      const tilt = Math.max(-0.22, Math.min(0.22, st.santaVy * 0.0007));
      ctx.rotate(tilt);

      // Harness line to reindeer
      ctx.strokeStyle = 'rgba(240,207,142,0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(32, 2);
      ctx.lineTo(74, 0);
      ctx.stroke();

      // Reindeer silhouette
      ctx.fillStyle = '#6f4b32';
      ctx.beginPath();
      ctx.ellipse(82, 2, 13, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(95, -5, 5, 0, Math.PI * 2);
      ctx.fill();
      // Rudolph nose
      ctx.fillStyle = '#e04f47';
      ctx.beginPath();
      ctx.arc(100, -4, 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#d9b166';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-36, 16);
      ctx.lineTo(28, 16);
      ctx.quadraticCurveTo(40, 16, 42, 4);
      ctx.stroke();

      ctx.fillStyle = '#c83e37';
      ctx.beginPath();
      ctx.roundRect(-34, -8, 66, 20, 6);
      ctx.fill();
      ctx.fillStyle = '#f0cf8e';
      ctx.beginPath();
      ctx.arc(-8, -12, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c83e37';
      ctx.beginPath();
      ctx.arc(-10, -16, 7, Math.PI, 0);
      ctx.fill();
      ctx.restore();

      for (let i = st.particles.length - 1; i >= 0; i--) {
        const p = st.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 320 * dt;
        p.life -= dt;
        if (p.life <= 0) {
          st.particles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life * 1.4);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      ctx.font = '700 14px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (let i = st.popups.length - 1; i >= 0; i--) {
        const pop = st.popups[i];
        pop.y -= 42 * dt;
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

      if (st.running && st.dist > ROUTE_DIST) {
        st.running = false;
        const isNew = saveBestScore('rooftop-delivery', st.score);
        if (st.score >= 200) unlockAchievement('rooftop_200');
        if (isNew && onScoreChange) onScoreChange();
        setUi({
          status: 'over',
          score: st.score,
          delivered: st.delivered,
          streak: st.streak,
          progress: 100,
          best: Math.max(getBestScore('rooftop-delivery') || 0, st.score),
          newRecord: isNew && st.score > 0,
        });
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [onScoreChange]);

  const finishEarly = () => {
    const st = stRef.current;
    st.running = false;
    const isNew = saveBestScore('rooftop-delivery', st.score);
    if (st.score >= 200) unlockAchievement('rooftop_200');
    if (isNew && onScoreChange) onScoreChange();
    setUi({
      status: 'over',
      score: st.score,
      delivered: st.delivered,
      streak: st.streak,
      progress: Math.min(100, Math.round((st.dist / ROUTE_DIST) * 100)),
      best: Math.max(getBestScore('rooftop-delivery') || 0, st.score),
      newRecord: isNew && st.score > 0,
    });
  };

  return (
    <div className="experience-panel">
      <div className="hud-bar">
        <div className="hud-pills">
          <div className="hud-pill gold">
            <span>Score</span> {ui.score}
          </div>
          <div className="hud-pill">
            <span>Delivered</span> {ui.delivered}
          </div>
          <div className="hud-pill">
            <span>Streak</span> {ui.streak}x
          </div>
          <div className="hud-pill">
            <Trophy size={13} color="#d9b166" />
            <span>Best</span> {ui.best}
          </div>
        </div>
        {ui.status === 'playing' && (
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-spruce btn-sm" onClick={boostUp}>
              Rise (↑)
            </button>
            <button className="btn btn-primary btn-sm" onClick={dropGift}>
              Drop Gift (Space)
            </button>
            <button className="btn btn-ghost btn-sm" onClick={finishEarly}>
              Finish
            </button>
          </div>
        )}
      </div>

      {ui.status === 'playing' && (
        <div style={{ height: 5, borderRadius: 99, background: 'rgba(255,255,255,0.08)', marginBottom: 12, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${ui.progress}%`, background: 'linear-gradient(90deg, #2d6f55, #d9b166)', transition: 'width 200ms linear' }} />
        </div>
      )}

      <div className="canvas-stage">
        <canvas ref={canvasRef} width={W} height={H} onClick={dropGift} />
        {ui.status !== 'playing' && (
          <div className="canvas-overlay">
            {ui.status === 'idle' ? (
              <>
                <h3>Rooftop Delivery</h3>
                <p>
                  Press <strong>↑ / W</strong> to glide and <strong>Space / Click</strong> to drop
                  parcels. Aim for <strong>golden chimneys</strong> for bonus points & build streaks!
                </p>
                <button className="btn btn-primary" onClick={resetAndStart}>
                  <Play size={16} /> Take Flight
                </button>
              </>
            ) : (
              <>
                <h3>{ui.newRecord ? 'New Delivery Record!' : 'Route Complete'}</h3>
                <p>
                  You delivered <strong style={{ color: '#f0cf8e' }}>{ui.delivered}</strong> gifts
                  for <strong>{ui.score}</strong> points.
                </p>
                <button className="btn btn-gold" onClick={resetAndStart}>
                  <RotateCcw size={16} /> Fly Again
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
