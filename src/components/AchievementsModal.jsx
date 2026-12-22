import { useEffect, useState } from 'react';
import { Award, Lock, Trophy, X } from 'lucide-react';
import { ACHIEVEMENTS, getRank } from '../utils/storage';

export default function AchievementsModal({ unlocked, xp, onClose }) {
  const rank = getRank(xp);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Achievements">
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>Holiday Trophies & Rank</h3>
            <p className="modal-sub">
              {unlocked.length} of {ACHIEVEMENTS.length} trophies unlocked · {xp} XP total
            </p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close Achievements">
            <X size={16} />
          </button>
        </div>

        <div className="rank-banner">
          <div className="rank-banner-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="rank-icon">
                <Trophy size={18} />
              </div>
              <div>
                <div className="rank-title">{rank.title}</div>
                <div className="rank-meta">
                  {rank.nextTitle
                    ? `${rank.nextMin - xp} XP to reach ${rank.nextTitle}`
                    : 'Maximum holiday legend rank achieved'}
                </div>
              </div>
            </div>
            <div className="rank-xp">{xp} XP</div>
          </div>
          <div className="rank-track">
            <div className="rank-fill" style={{ width: `${rank.progress}%` }} />
          </div>
        </div>

        <div className="ach-grid">
          {ACHIEVEMENTS.map((a) => {
            const done = unlocked.includes(a.id);
            return (
              <div key={a.id} className={`ach-item ${done ? 'unlocked' : ''}`}>
                <div className="ach-icon">
                  {done ? <Award size={18} /> : <Lock size={15} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="ach-title">{a.title}</div>
                  <div className="ach-desc">{a.desc}</div>
                </div>
                <span className="ach-xp">+{a.xp}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
