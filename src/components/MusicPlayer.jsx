import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import {
  CHRISTMAS_TRACKS,
  getMusicState,
  nextTrack,
  prevTrack,
  selectTrack,
  setMusicVolume,
  startMusic,
  subscribeMusic,
  toggleMusic,
} from '../utils/musicBox';

export default function MusicPlayer({ muted }) {
  const [state, setState] = useState(() => getMusicState());
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const unsub = subscribeMusic(setState);
    return unsub;
  }, []);

  // Browser-safe autoplay: begin background Christmas music on first user gesture
  useEffect(() => {
    let started = false;
    const unlock = () => {
      if (started) return;
      started = true;
      if (!muted && getMusicState().enabled && !getMusicState().playing) {
        startMusic();
      }
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [muted]);

  const isPlaying = state.playing && !muted;

  return (
    <aside className={`music-dock ${expanded ? 'is-expanded' : ''}`} aria-label="Christmas background music player">
      {expanded && (
        <div className="music-drawer">
          <div className="music-drawer-head">
            <span className="music-drawer-title">
              <Music2 size={14} /> Holiday Radio
            </span>
            <span className="music-drawer-count">{CHRISTMAS_TRACKS.length} carols</span>
          </div>

          <div className="music-tracklist">
            {CHRISTMAS_TRACKS.map((track, idx) => {
              const active = idx === state.trackIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  className={`music-track-item ${active ? 'active' : ''}`}
                  onClick={() => selectTrack(idx)}
                >
                  <span className="music-track-num">{idx + 1}</span>
                  <span className="music-track-name">{track.title}</span>
                  {active && isPlaying && (
                    <span className="music-eq is-mini" aria-hidden="true">
                      <i /><i /><i />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="music-volume-row">
            <Volume2 size={14} className="music-vol-icon" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={state.volume}
              onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
              aria-label="Music volume"
              className="music-slider"
            />
            <span className="music-vol-pct">{Math.round(state.volume * 100)}%</span>
          </div>
        </div>
      )}

      <div className="music-pill">
        <button
          type="button"
          className="music-play-btn"
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Pause Christmas music' : 'Play Christmas music'}
          title={isPlaying ? 'Pause music' : 'Play Christmas music'}
        >
          {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" style={{ marginLeft: 1 }} />}
        </button>

        <button
          type="button"
          className="music-now-btn"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-label="Toggle holiday playlist"
        >
          <span className={`music-eq ${isPlaying ? 'is-live' : ''}`} aria-hidden="true">
            <i /><i /><i />
          </span>
          <span className="music-now-meta">
            <span className="music-now-label">
              {muted ? 'Muted' : isPlaying ? 'Now Playing' : 'Tap to Play'}
            </span>
            <span className="music-now-title">{state.track.title}</span>
          </span>
          {expanded ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
        </button>

        <div className="music-skip-group">
          <button
            type="button"
            className="music-skip-btn"
            onClick={prevTrack}
            aria-label="Previous carol"
            title="Previous"
          >
            <SkipBack size={13} />
          </button>
          <button
            type="button"
            className="music-skip-btn"
            onClick={nextTrack}
            aria-label="Next carol"
            title="Next"
          >
            <SkipForward size={13} />
          </button>
        </div>
      </div>
    </aside>
  );
}
