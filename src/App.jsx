import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CalendarDays,
  Check,
  Clock,
  Flame,
  Gamepad2,
  Heart,
  Maximize2,
  Minimize2,
  Palette,
  Play,
  Search,
  Share2,
  Shuffle,
  Snowflake,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  Wand2,
  X,
} from 'lucide-react';
import SnowCanvas from './components/SnowCanvas';
import CardArt from './components/CardArt';
import AdventModal from './components/AdventModal';
import AchievementsModal from './components/AchievementsModal';
import CommandPalette from './components/CommandPalette';
import MusicPlayer from './components/MusicPlayer';
import { CATEGORIES, GAMES } from './data/games';
import { isMuted, setMuted, sfx } from './utils/sound';
import { syncMusicMute } from './utils/musicBox';
import {
  getAllScores,
  getFavorites,
  getRank,
  getRecent,
  getUnlockedAchievements,
  getXp,
  loadData,
  markVisited,
  saveData,
  toggleFavorite,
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
  { label: 'Cozy', count: 52 },
  { label: 'Blizzard', count: 105 },
  { label: 'Off', count: 0 },
];

const THEMES = [
  { id: 'sky', label: 'Winter Sky' },
  { id: 'velvet', label: 'Berry Velvet' },
  { id: 'pine', label: 'Alpine Pine' },
];

const CATEGORY_ICONS = {
  all: Flame,
  favorites: Heart,
  games: Gamepad2,
  create: Wand2,
  cozy: Snowflake,
};

function getCountdown() {
  const now = new Date();
  const year = now.getFullYear();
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
  const [favorites, setFavorites] = useState(() => getFavorites());
  const [recentIds, setRecentIds] = useState(() => getRecent());
  const [xp, setXp] = useState(() => getXp());
  const [unlocked, setUnlocked] = useState(() => getUnlockedAchievements());
  const [countdown, setCountdown] = useState(() => getCountdown());
  const [themeIdx, setThemeIdx] = useState(() => loadData('theme_idx', 0));
  const [snowIdx, setSnowIdx] = useState(() => loadData('snow_idx', 1));
  const [showAdvent, setShowAdvent] = useState(false);
  const [showTrophies, setShowTrophies] = useState(false);
  const [showCmd, setShowCmd] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const playerShellRef = useRef(null);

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
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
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
      syncMusicMute(next);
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

  const handleToggleFavorite = useCallback((gameId, e) => {
    if (e) e.stopPropagation();
    sfx.click();
    setFavorites(toggleFavorite(gameId));
  }, []);

  const activeGame = useMemo(
    () => GAMES.find((g) => g.id === activeId) || null,
    [activeId]
  );

  const openExperience = useCallback((id) => {
    sfx.click();
    markVisited(id);
    setRecentIds(getRecent());
    setCopiedShare(false);
    window.location.hash = `#/${id}`;
    setActiveId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goHome = useCallback(() => {
    sfx.click();
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setActiveId(null);
    refreshScores();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [refreshScores]);

  const launchRandom = useCallback(() => {
    const pool = activeId ? GAMES.filter((g) => g.id !== activeId) : GAMES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) openExperience(pick.id);
  }, [activeId, openExperience]);

  const toggleFullscreen = useCallback(() => {
    const el = playerShellRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const handleShareGame = useCallback(() => {
    const url = window.location.href;
    navigator.clipboard?.writeText(url).catch(() => {});
    sfx.click();
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  }, []);

  const dismissToast = useCallback((tid) => {
    setToasts((prev) => prev.filter((t) => t.tid !== tid));
  }, []);

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GAMES.filter((g) => {
      const catMatch =
        category === 'all'
          ? true
          : category === 'favorites'
          ? favorites.includes(g.id)
          : g.category === category;
      const qMatch =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.badge.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [category, favorites, query]);

  const recentGames = useMemo(
    () => recentIds.map((id) => GAMES.find((g) => g.id === id)).filter(Boolean),
    [recentIds]
  );

  const moreGames = useMemo(
    () => GAMES.filter((g) => g.id !== activeId).slice(0, 8),
    [activeId]
  );

  const renderTile = (game, { isHero = false } = {}) => {
    const best = scores[game.id];
    const isFav = favorites.includes(game.id);
    const ribbonClass = game.tag ? game.tag.toLowerCase() : '';

    return (
      <div
        key={game.id}
        id={`card-${game.id}`}
        className={`portal-tile ${isHero ? 'is-hero' : ''}`}
      >
        <button
          type="button"
          className="tile-open-btn"
          onClick={() => openExperience(game.id)}
          aria-label={`Play ${game.title}`}
        />

        <CardArt id={game.id} />
        <div className="tile-scrim" />

        <div className="tile-top-left" aria-hidden="true">
          {game.tag && <span className={`tile-ribbon ${ribbonClass}`}>{game.tag}</span>}
          {best != null && (
            <span className="tile-score-chip">
              <Trophy size={10} /> {best}
            </span>
          )}
        </div>

        <button
          type="button"
          className={`tile-fav-btn ${isFav ? 'is-fav' : ''}`}
          onClick={(e) => handleToggleFavorite(game.id, e)}
          aria-label={isFav ? `Remove ${game.title} from favorites` : `Add ${game.title} to favorites`}
          title={isFav ? 'Favorited' : 'Save to Favorites'}
        >
          <Heart size={14} fill={isFav ? 'currentColor' : 'none'} />
        </button>

        <div className="tile-play-circle" aria-hidden="true">
          <Play size={22} fill="currentColor" style={{ marginLeft: 3 }} />
        </div>

        <div className="tile-info" aria-hidden="true">
          <span className="tile-title">{game.title}</span>
          <span className="tile-sub">
            {isHero ? game.description : game.badge}
          </span>
          {isHero && (
            <div className="hero-play-row">
              <span className="hero-play-cta">
                <Play size={16} fill="currentColor" /> Play Now
              </span>
            </div>
          )}
        </div>
      </div>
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

  const showMosaic = category === 'all' && !query.trim();
  const featuredGame = GAMES[0];
  const mosaicTiles = GAMES.slice(1, 5);
  const createGames = GAMES.filter((g) => g.category === 'create');
  const cozyGames = GAMES.filter((g) => g.category === 'cozy');
  const arcadeRest = GAMES.filter((g) => g.category === 'games').slice(1);

  return (
    <>
      <SnowCanvas intensity={snow.count} showAurora={snow.count > 0} />
      <div className="app-shell">
        <header className="topbar">
          <div className="topbar-inner">
            <button className="brand" onClick={goHome} aria-label="Noel Arcade home">
              <span className="brand-mark">
                <Sparkles size={19} strokeWidth={2.4} />
              </span>
              <span className="brand-text">
                <span className="brand-name">Noel Arcade</span>
                <span className="brand-sub">{rank.title} · {xp} XP</span>
              </span>
            </button>

            <div className="header-search">
              <Search size={16} className="search-icon" />
              <input
                type="search"
                className="search-input"
                placeholder="Search games, studios, music…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (activeId) goHome();
                }}
                aria-label="Search games and experiences"
              />
              {query ? (
                <button
                  className="search-clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              ) : (
                <button
                  className="search-shortcut-btn hide-mobile"
                  onClick={() => setShowCmd(true)}
                  aria-label="Open command palette"
                >
                  {shortcutLabel}
                </button>
              )}
            </div>

            <div className="topbar-actions">
              <div className="countdown-chip hide-mobile" title="Countdown to Christmas">
                <span className="label">Dec 25</span>
                <span>
                  {countdown.days}d {String(countdown.hours).padStart(2, '0')}h{' '}
                  {String(countdown.mins).padStart(2, '0')}m
                </span>
              </div>

              <button
                className="icon-btn"
                onClick={() => {
                  sfx.click();
                  setShowAdvent(true);
                }}
                aria-label="Open December Advent Calendar"
                title="Advent Calendar"
              >
                <CalendarDays size={16} />
                <span className="hide-mobile">Advent</span>
              </button>

              <button
                className="icon-btn"
                onClick={() => {
                  sfx.click();
                  setShowTrophies(true);
                }}
                aria-label={`Open Holiday Trophies (${unlocked.length} unlocked)`}
                title="Trophies & XP"
              >
                <Trophy size={16} color="#ffd166" />
                <span>{unlocked.length}</span>
              </button>

              <button
                className="icon-btn"
                onClick={cycleTheme}
                title={`Theme: ${theme.label}`}
                aria-label={`Switch theme (current: ${theme.label})`}
              >
                <Palette size={16} />
              </button>

              <button
                className={`icon-btn ${!muted ? 'active' : ''}`}
                onClick={toggleSound}
                aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                title={muted ? 'Sound Off' : 'Sound On'}
              >
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            </div>
          </div>
        </header>

        <main className="main-container">
          {!activeGame ? (
            <>
              {/* Sticky Poki-style Category Pills + Surprise Launcher */}
              <div className="category-bar">
                <div className="category-pills" role="tablist" aria-label="Game categories">
                  {CATEGORIES.map((c) => {
                    const Icon = CATEGORY_ICONS[c.id] || Gamepad2;
                    const count =
                      c.id === 'all'
                        ? GAMES.length
                        : c.id === 'favorites'
                        ? favorites.length
                        : GAMES.filter((g) => g.category === c.id).length;
                    return (
                      <button
                        key={c.id}
                        role="tab"
                        aria-selected={category === c.id}
                        className={`cat-pill ${category === c.id ? 'active' : ''}`}
                        onClick={() => {
                          sfx.click();
                          setCategory(c.id);
                        }}
                      >
                        <Icon size={15} />
                        <span>{c.label}</span>
                        <span className="cat-count">{count}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="surprise-btn"
                  onClick={launchRandom}
                  title="Jump into a random game"
                >
                  <Shuffle size={15} />
                  <span>Play Random</span>
                </button>
              </div>

              {showMosaic ? (
                <>
                  {/* Hero Poki Bento Mosaic — Instant Play Above the Fold */}
                  <section className="portal-mosaic" aria-label="Featured holiday games">
                    {renderTile(featuredGame, { isHero: true })}
                    {mosaicTiles.map((g) => renderTile(g))}
                  </section>

                  {/* Recently Played Row */}
                  {recentGames.length > 0 && (
                    <section className="rail-section" aria-label="Recently played">
                      <div className="rail-head">
                        <h2 className="rail-title">
                          <Clock size={19} color="#ffd166" /> Jump Back In
                        </h2>
                        <span className="rail-meta">Recently played</span>
                      </div>
                      <div className="tile-grid-recent">
                        {recentGames.map((g) => renderTile(g))}
                      </div>
                    </section>
                  )}

                  {/* Creative Studios & Music */}
                  <section className="rail-section" aria-labelledby="sec-create">
                    <div className="rail-head">
                      <h2 className="rail-title" id="sec-create">
                        <Wand2 size={19} color="#06d6a0" /> Creative Studios & Music
                      </h2>
                      <span className="rail-meta">Build, shake, decorate & compose</span>
                    </div>
                    <div className="tile-grid-4">
                      {createGames.map((g) => renderTile(g))}
                    </div>
                  </section>

                  {/* Cozy, Live & Party Tools */}
                  <section className="rail-section" aria-labelledby="sec-cozy">
                    <div className="rail-head">
                      <h2 className="rail-title" id="sec-cozy">
                        <Snowflake size={19} color="#38bdf8" /> Cozy, Live & Party
                      </h2>
                      <span className="rail-meta">Live tracker, hearth & party tools</span>
                    </div>
                    <div className="tile-grid-4">
                      {cozyGames.map((g) => renderTile(g))}
                    </div>
                  </section>

                  {/* Quick Arcade Extras */}
                  <section className="rail-section" aria-labelledby="sec-arcade">
                    <div className="rail-head">
                      <h2 className="rail-title" id="sec-arcade">
                        <Gamepad2 size={19} color="#ef476f" /> More Arcade Hits
                      </h2>
                      <span className="rail-meta">High-score challenges</span>
                    </div>
                    <div className="tile-grid-3">
                      {[featuredGame, ...arcadeRest].map((g) => renderTile(g))}
                    </div>
                  </section>
                </>
              ) : filteredGames.length === 0 ? (
                <div className="empty-state">
                  <h3>
                    {category === 'favorites'
                      ? 'No favorites saved yet'
                      : 'No matching games found'}
                  </h3>
                  <p>
                    {category === 'favorites'
                      ? 'Tap the heart icon on any game tile to pin your favorites right here.'
                      : 'Try searching a different keyword or browse all 11 holiday experiences.'}
                  </p>
                  <button
                    className="btn btn-gold"
                    onClick={() => {
                      setQuery('');
                      setCategory('all');
                    }}
                  >
                    Browse All Games
                  </button>
                </div>
              ) : (
                <section
                  className={filteredGames.length <= 3 ? 'tile-grid-3' : 'tile-grid-4'}
                  aria-label="Filtered games"
                >
                  {filteredGames.map((g) => renderTile(g))}
                </section>
              )}
            </>
          ) : (
            /* ─── Dedicated Poki / CrazyGames Player Stage ─── */
            <div className="player-layout">
              <div className="player-shell" ref={playerShellRef}>
                <div className="player-stage">{renderExperience()}</div>

                <div className="player-toolbar">
                  <div className="player-meta">
                    <div className="player-thumb" aria-hidden="true">
                      <CardArt id={activeGame.id} />
                    </div>
                    <div className="player-title-wrap">
                      <div className="player-title-row">
                        <h1>{activeGame.title}</h1>
                        <span className="player-badge">{activeGame.badge}</span>
                        {scores[activeGame.id] != null && (
                          <span className="tile-score-chip">
                            <Trophy size={11} /> Best: {scores[activeGame.id]}
                          </span>
                        )}
                      </div>
                      <p className="player-desc">{activeGame.description}</p>
                    </div>
                  </div>

                  <div className="player-actions">
                    <button
                      type="button"
                      className={`player-btn ${favorites.includes(activeGame.id) ? 'is-fav' : ''}`}
                      onClick={(e) => handleToggleFavorite(activeGame.id, e)}
                      aria-label="Favorite this game"
                    >
                      <Heart
                        size={15}
                        fill={favorites.includes(activeGame.id) ? 'currentColor' : 'none'}
                      />
                      <span className="hide-mobile">
                        {favorites.includes(activeGame.id) ? 'Saved' : 'Like'}
                      </span>
                    </button>

                    <button
                      type="button"
                      className={`player-btn ${copiedShare ? 'is-shared' : ''}`}
                      onClick={handleShareGame}
                      aria-label="Copy link to share"
                    >
                      {copiedShare ? <Check size={15} /> : <Share2 size={15} />}
                      <span className="hide-mobile">{copiedShare ? 'Copied!' : 'Share'}</span>
                    </button>

                    <button
                      type="button"
                      className="player-btn"
                      onClick={toggleFullscreen}
                      aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                      title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                    >
                      {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                      <span className="hide-mobile">
                        {isFullscreen ? 'Exit' : 'Fullscreen'}
                      </span>
                    </button>

                    <button
                      type="button"
                      className="player-btn"
                      onClick={goHome}
                      aria-label="Back to all games"
                    >
                      <ArrowLeft size={15} />
                      <span>All Games</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Related Games Rail right below player */}
              <section className="rail-section" aria-label="More games to play">
                <div className="rail-head">
                  <h2 className="rail-title">
                    <Flame size={19} color="#ef476f" /> More Games to Play
                  </h2>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={launchRandom}
                  >
                    <Shuffle size={13} /> Surprise Me
                  </button>
                </div>
                <div className="tile-grid-4">
                  {moreGames.map((g) => renderTile(g))}
                </div>
              </section>
            </div>
          )}
        </main>

        <footer className="footer">
          <strong>Noel Arcade</strong> · Instant-play holiday portal · Progress saved locally.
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

      <MusicPlayer muted={muted} />
    </>
  );
}
