import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CalendarDays,
  Palette,
  Search,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import SnowCanvas from './components/SnowCanvas';
import CardArt from './components/CardArt';
import AdventModal from './components/AdventModal';
import AchievementsModal from './components/AchievementsModal';
import CommandPalette from './components/CommandPalette';
import { CATEGORIES, GAMES } from './data/games';
import { isMuted, setMuted, sfx } from './utils/sound';
import {
  getAllScores,
  getRank,
  getUnlockedAchievements,
  getXp,
  loadData,
  markVisited,
  saveData,
} from './utils/storage';

import GiftCatcher from './experiences/GiftCatcher';
import RooftopDelivery from './experiences/RooftopDelivery';
import EmojiQuiz from './experiences/EmojiQuiz';
import TreeDecorator from './experiences/TreeDecorator';
import SnowGlobe from './experiences/SnowGlobe';
import GingerbreadBuilder from './experiences/GingerbreadBuilder';
import JinglePiano from './experiences/JinglePiano';
import NaughtyNice from './experiences/NaughtyNice';
import SantaTracker from './experiences/SantaTracker';
import CozyFireplace from './experiences/CozyFireplace';
import SecretSanta from './experiences/SecretSanta';

const SNOW_LEVELS = [
  { label: 'Light', count: 28 },
  { label: 'Cozy', count: 50 },
  { label: 'Blizzard', count: 105 },
  { label: 'Off', count: 0 },
];

const THEMES = [
  { id: 'pine', label: 'Alpine Pine' },
  { id: 'velvet', label: 'Warm Velvet' },
  { id: 'cedar', label: 'Nordic Night' },
];

const SECTION_META = [
  { id: 'games', title: 'Arcade & Quizzes', subtitle: '3 interactive games with saved high scores', layout: 'arcade-grid-3' },
  { id: 'create', title: 'Creative Studios & Music', subtitle: '4 hands-on labs to build, shake, and compose', layout: 'arcade-grid-2' },
  { id: 'cozy', title: 'Cozy, Live & Party Tools', subtitle: '4 seasonal experiences for home and friends', layout: 'arcade-grid-2' },
];

function getCountdown() {
  const now = new Date();
  let year = now.getFullYear();
  let target = new Date(year, 11, 25, 0, 0, 0);
  if (now > target) {
    target = new Date(year + 1, 11, 25, 0, 0, 0);
  }
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

function readHashId() {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  return GAMES.some((g) => g.id === raw) ? raw : null;
}

export default function App() {
  const [activeId, setActiveId] = useState(() => readHashId());
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [muted, setMutedState] = useState(isMuted());
  const [scores, setScores] = useState(() => getAllScores());
  const [xp, setXp] = useState(() => getXp());
  const [unlocked, setUnlocked] = useState(() => getUnlockedAchievements());
  const [countdown, setCountdown] = useState(() => getCountdown());
  const [themeIdx, setThemeIdx] = useState(() => loadData('theme_idx', 0));
  const [snowIdx, setSnowIdx] = useState(() => loadData('snow_idx', 1));
  const [showAdvent, setShowAdvent] = useState(false);
  const [showTrophies, setShowTrophies] = useState(false);
  const [showCmd, setShowCmd] = useState(false);
  const [toasts, setToasts] = useState([]);

  const isMac = useMemo(
    () => typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.platform || ''),
    []
  );
  const shortcutLabel = isMac ? '⌘K' : 'Ctrl+K';

  const theme = THEMES[themeIdx] || THEMES[0];
  const snow = SNOW_LEVELS[snowIdx] || SNOW_LEVELS[1];
  const rank = getRank(xp);

  // Sync browser Back/Forward hash navigation
  useEffect(() => {
    const onHash = () => setActiveId(readHashId());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme.id);
    saveData('theme_idx', themeIdx);
  }, [theme.id, themeIdx]);

  useEffect(() => {
    saveData('snow_idx', snowIdx);
  }, [snowIdx]);

  useEffect(() => {
    const id = setInterval(() => setCountdown(getCountdown()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onAch = (e) => {
      const ach = e.detail;
      setUnlocked(getUnlockedAchievements());
      sfx.catchStar();
      const tid = Date.now() + Math.random();
      setToasts((prev) => [...prev, { ...ach, tid }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.tid !== tid));
      }, 3600);
    };
    const onXp = (e) => setXp(e.detail);
    window.addEventListener('noel:achievement', onAch);
    window.addEventListener('noel:xp', onXp);
    return () => {
      window.removeEventListener('noel:achievement', onAch);
      window.removeEventListener('noel:xp', onXp);
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowCmd((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const refreshScores = useCallback(() => setScores(getAllScores()), []);

  const toggleSound = useCallback(() => {
    setMutedState((prev) => {
      const next = !prev;
      setMuted(next);
      if (!next) sfx.click();
      return next;
    });
  }, []);

  const cycleTheme = useCallback(() => {
    sfx.click();
    setThemeIdx((i) => (i + 1) % THEMES.length);
  }, []);

  const cycleSnow = useCallback(() => {
    sfx.click();
    setSnowIdx((i) => (i + 1) % SNOW_LEVELS.length);
  }, []);

  const activeGame = useMemo(
    () => GAMES.find((g) => g.id === activeId) || null,
    [activeId]
  );

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GAMES.filter((g) => {
      const catMatch = category === 'all' || g.category === category;
      const qMatch =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.badge.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [category, query]);

  const openExperience = useCallback((id) => {
    sfx.click();
    markVisited(id);
    window.location.hash = `#/${id}`;
    setActiveId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goHome = useCallback(() => {
    sfx.click();
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setActiveId(null);
    refreshScores();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [refreshScores]);

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const dismissToast = (tid) => {
    setToasts((prev) => prev.filter((t) => t.tid !== tid));
  };

  const renderCard = (game) => {
    const best = scores[game.id];
    return (
      <button
        key={game.id}
        id={`card-${game.id}`}
        className="game-card"
        onMouseMove={handleCardMove}
        onClick={() => openExperience(game.id)}
      >
        <div className="game-art">
          <CardArt id={game.id} />
          <span className="game-badge">{game.badge}</span>
        </div>
        <div className="game-body">
          <h3>{game.title}</h3>
          <p className="game-desc">{game.description}</p>
          <div className="game-meta">
            {best != null ? (
              <span className="best-score">
                {game.scoreLabel || 'Best'}: {best}
              </span>
            ) : (
              <span>{game.meta}</span>
            )}
            <span className="play-link">
              Open <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </button>
    );
  };

  const renderExperience = () => {
    switch (activeId) {
      case 'gift-catcher': return <GiftCatcher onScoreChange={refreshScores} />;
      case 'rooftop-delivery': return <RooftopDelivery onScoreChange={refreshScores} />;
      case 'emoji-quiz': return <EmojiQuiz onScoreChange={refreshScores} />;
      case 'tree-decorator': return <TreeDecorator />;
      case 'snow-globe': return <SnowGlobe />;
      case 'gingerbread': return <GingerbreadBuilder />;
      case 'jingle-piano': return <JinglePiano />;
      case 'naughty-nice': return <NaughtyNice />;
      case 'santa-tracker': return <SantaTracker />;
      case 'cozy-fireplace': return <CozyFireplace />;
      case 'secret-santa': return <SecretSanta />;
      default: return null;
    }
  };

  const showSectioned = category === 'all' && !query.trim();

  return (
    <>
      <SnowCanvas intensity={snow.count} showAurora={snow.count > 0} />
      <div className="app-shell">
        <header className="topbar">
          <div className="topbar-inner">
            <button className="brand" onClick={goHome} aria-label="Noel Arcade home">
              <span className="brand-mark">
                <Sparkles size={17} strokeWidth={2.2} />
              </span>
              <span className="brand-text">
                <span className="brand-name">Noel Arcade</span>
                <span className="brand-sub">{rank.title} · {xp} XP</span>
              </span>
            </button>

            <div className="topbar-actions">
              <div className="countdown-chip hide-mobile" title="Countdown to Christmas">
                <span className="label">Dec 25</span>
                <span>
                  {countdown.days}d {String(countdown.hours).padStart(2, '0')}h{' '}
                  {String(countdown.mins).padStart(2, '0')}m{' '}
                  {String(countdown.secs).padStart(2, '0')}s
                </span>
              </div>

              <button
                className="icon-btn"
                onClick={() => {
                  sfx.click();
                  setShowAdvent(true);
                }}
                aria-label="Open December Advent Calendar"
              >
                <CalendarDays size={15} />
                <span className="hide-mobile">Advent</span>
              </button>

              <button
                className="icon-btn"
                onClick={() => {
                  sfx.click();
                  setShowTrophies(true);
                }}
                aria-label={`Open Holiday Trophies (${unlocked.length} unlocked)`}
              >
                <Trophy size={15} color="#d9b166" />
                <span>{unlocked.length}</span>
              </button>

              <button
                className="icon-btn"
                onClick={cycleTheme}
                title={`Theme: ${theme.label}`}
                aria-label={`Switch theme (current: ${theme.label})`}
              >
                <Palette size={15} />
              </button>

              <button
                className="icon-btn hide-mobile"
                onClick={() => setShowCmd(true)}
                aria-label="Open command palette"
              >
                <span className="kbd-hint">{shortcutLabel}</span>
              </button>

              <button
                className={`icon-btn ${!muted ? 'active' : ''}`}
                onClick={toggleSound}
                aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              >
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            </div>
          </div>
        </header>

        <main className="main-container">
          {!activeGame ? (
            <>
              <section className="hero">
                <div className="hero-top">
                  <div className="hero-copy">
                    <h1>Eleven festive worlds, one cozy arcade.</h1>
                    <p className="hero-sub">
                      Play holiday games with power-ups, build greeting cards and gingerbread
                      cottages, open daily Advent doors, and follow Santa live across the globe.
                    </p>
                  </div>

                  <div className="hero-stats" aria-label="Arcade summary">
                    <div className="hero-stat">
                      <strong>{GAMES.length}</strong>
                      <span>Experiences</span>
                    </div>
                    <div className="hero-stat">
                      <strong>{unlocked.length}/10</strong>
                      <span>Trophies</span>
                    </div>
                    <div className="hero-stat">
                      <strong>{xp} XP</strong>
                      <span>{rank.title}</span>
                    </div>
                    <div className="hero-stat">
                      <strong>{countdown.days}d {countdown.hours}h</strong>
                      <span>To Dec 25</span>
                    </div>
                  </div>
                </div>
              </section>

              <div className="filter-row">
                <div className="tabs" role="tablist" aria-label="Experience categories">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      role="tab"
                      aria-selected={category === c.id}
                      className={`tab-btn ${category === c.id ? 'active' : ''}`}
                      onClick={() => {
                        sfx.click();
                        setCategory(c.id);
                      }}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>

                <div className="search-wrap">
                  <Search size={15} className="search-icon" />
                  <input
                    type="search"
                    className="search-input"
                    placeholder="Find a game or studio…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search experiences"
                  />
                  {query && (
                    <button
                      className="search-clear"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {filteredGames.length === 0 ? (
                <div
                  className="experience-panel"
                  style={{ textAlign: 'center', padding: '48px 24px' }}
                >
                  <h3 style={{ fontSize: 22, marginBottom: 8 }}>No matches found</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>
                    Try another keyword or browse all 11 holiday experiences.
                  </p>
                  <button
                    className="btn btn-ghost"
                    onClick={() => {
                      setQuery('');
                      setCategory('all');
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : showSectioned ? (
                <div className="section-stack">
                  {SECTION_META.map((sec) => {
                    const secGames = GAMES.filter((g) => g.category === sec.id);
                    return (
                      <section key={sec.id} aria-labelledby={`sec-${sec.id}`}>
                        <div className="hub-section-head">
                          <h2 id={`sec-${sec.id}`}>{sec.title}</h2>
                          <span>{sec.subtitle}</span>
                        </div>
                        <div className={sec.layout}>{secGames.map(renderCard)}</div>
                      </section>
                    );
                  })}
                </div>
              ) : (
                <section
                  className={filteredGames.length === 4 ? 'arcade-grid-2' : 'arcade-grid-3'}
                  aria-label="Filtered Christmas experiences"
                >
                  {filteredGames.map(renderCard)}
                </section>
              )}
            </>
          ) : (
            <section>
              <div className="view-header">
                <div className="view-header-left">
                  <button className="back-btn" onClick={goHome}>
                    <ArrowLeft size={15} /> Back to Hub
                  </button>
                  <div className="view-title">
                    <h2>{activeGame.title}</h2>
                    <p>{activeGame.description}</p>
                  </div>
                </div>
              </div>
              {renderExperience()}
            </section>
          )}
        </main>

        <footer className="footer">
          <strong>Noel Arcade</strong> · Christmas 2026 · Saved locally with Web Audio synthesis.
          <span className="hide-mobile">
            {' '}Press <strong>{shortcutLabel}</strong> to jump anywhere.
          </span>
        </footer>
      </div>

      {showAdvent && <AdventModal onClose={() => setShowAdvent(false)} />}
      {showTrophies && (
        <AchievementsModal
          unlocked={unlocked}
          xp={xp}
          onClose={() => setShowTrophies(false)}
        />
      )}
      {showCmd && (
        <CommandPalette
          onClose={() => setShowCmd(false)}
          onSelectGame={openExperience}
          onToggleSound={toggleSound}
          onCycleSnow={cycleSnow}
          onOpenAdvent={() => setShowAdvent(true)}
          onOpenTrophies={() => setShowTrophies(true)}
          muted={muted}
          snowLevel={snow.label}
        />
      )}

      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.tid} className="toast">
            <div className="toast-icon">
              <Award size={15} />
            </div>
            <div>
              <div className="toast-title">{t.title}</div>
              <div className="toast-sub">+{t.xp} XP unlocked</div>
            </div>
            <button
              className="toast-close"
              onClick={() => dismissToast(t.tid)}
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
