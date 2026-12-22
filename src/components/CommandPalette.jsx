import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Gift, Search, Snowflake, Trophy, Volume2, VolumeX, X } from 'lucide-react';
import { GAMES } from '../data/games';

export default function CommandPalette({
  onClose,
  onSelectGame,
  onToggleSound,
  onCycleSnow,
  onOpenAdvent,
  onOpenTrophies,
  muted,
  snowLevel,
}) {
  const [q, setQ] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const items = useMemo(() => {
    const quick = [
      { id: '__advent', title: 'Open Advent Calendar', sub: '25 daily surprises', kind: 'Action', icon: Gift, run: onOpenAdvent },
      { id: '__trophies', title: 'View Holiday Trophies & Rank', sub: 'Track XP & badges', kind: 'Action', icon: Trophy, run: onOpenTrophies },
      {
        id: '__sound',
        title: muted ? 'Unmute Sound Engine' : 'Mute Sound Engine',
        sub: 'Toggle Web Audio bells & SFX',
        kind: 'Setting',
        icon: muted ? Volume2 : VolumeX,
        run: onToggleSound,
      },
      {
        id: '__snow',
        title: `Snowfall Intensity: ${snowLevel}`,
        sub: 'Cycle light / cozy / blizzard / off',
        kind: 'Setting',
        icon: Snowflake,
        run: onCycleSnow,
      },
    ];
    const gameItems = GAMES.map((g) => ({
      id: g.id,
      title: g.title,
      sub: g.description,
      kind: g.badge,
      icon: ArrowRight,
      run: () => onSelectGame(g.id),
    }));
    const all = [...gameItems, ...quick];
    const term = q.trim().toLowerCase();
    if (!term) return all;
    return all.filter(
      (it) =>
        it.title.toLowerCase().includes(term) ||
        it.sub.toLowerCase().includes(term) ||
        it.kind.toLowerCase().includes(term)
    );
  }, [q, muted, snowLevel, onSelectGame, onToggleSound, onCycleSnow, onOpenAdvent, onOpenTrophies]);

  const safeIdx = Math.min(activeIdx, Math.max(0, items.length - 1));

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(items.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && items[safeIdx]) {
        items[safeIdx].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [items, safeIdx, onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="cmd-card" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={16} color="#9da6a0" />
          <input
            ref={inputRef}
            className="cmd-input"
            placeholder="Jump to a game, studio, or setting…"
            aria-label="Search commands and experiences"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActiveIdx(0);
            }}
          />
          <button
            className="icon-btn"
            style={{ height: 28, padding: '0 8px' }}
            onClick={onClose}
            aria-label="Close command palette"
          >
            <X size={14} />
          </button>
        </div>

        <div className="cmd-list">
          {items.length === 0 ? (
            <p className="cmd-empty">No commands matching “{q}”.</p>
          ) : (
            items.map((it, idx) => {
              const Icon = it.icon;
              return (
                <button
                  key={it.id}
                  className={`cmd-item ${idx === safeIdx ? 'active' : ''}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    it.run();
                    onClose();
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="cmd-title">{it.title}</div>
                    <div className="cmd-sub">{it.sub}</div>
                  </div>
                  <span className="cmd-kind">{it.kind}</span>
                  <Icon size={14} color="#9da6a0" />
                </button>
              );
            })
          )}
        </div>
        <div className="cmd-footer">
          <span>↑↓ Navigate</span>
          <span>↵ Open</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
