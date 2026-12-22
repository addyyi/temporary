import { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import { playBellNote } from '../utils/sound';
import { unlockAchievement } from '../utils/storage';

const KEYS = [
  { note: 'C4', key: 'A', freq: 261.63 },
  { note: 'D4', key: 'S', freq: 293.66 },
  { note: 'E4', key: 'D', freq: 329.63 },
  { note: 'F4', key: 'F', freq: 349.23 },
  { note: 'G4', key: 'G', freq: 392.0 },
  { note: 'A4', key: 'H', freq: 440.0 },
  { note: 'B4', key: 'J', freq: 493.88 },
  { note: 'C5', key: 'K', freq: 523.25 },
  { note: 'D5', key: 'L', freq: 587.33 },
  { note: 'E5', key: ';', freq: 659.25 },
];

const SONGS = [
  {
    id: 'jingle',
    title: 'Jingle Bells',
    notes: [
      ['E4', 280], ['E4', 280], ['E4', 520],
      ['E4', 280], ['E4', 280], ['E4', 520],
      ['E4', 280], ['G4', 280], ['C4', 340], ['D4', 240], ['E4', 650],
      ['F4', 280], ['F4', 280], ['F4', 360], ['F4', 220],
      ['F4', 280], ['E4', 280], ['E4', 280], ['E4', 220],
      ['E4', 280], ['D4', 280], ['D4', 280], ['E4', 280], ['D4', 480], ['G4', 520],
    ],
  },
  {
    id: 'wish',
    title: 'We Wish You',
    notes: [
      ['C4', 300], ['F4', 300], ['F4', 180], ['G4', 180], ['F4', 180], ['E4', 180],
      ['D4', 300], ['D4', 300], ['D4', 300], ['G4', 300], ['G4', 180], ['A4', 180],
      ['G4', 180], ['F4', 180], ['E4', 300], ['C4', 300], ['C4', 300],
      ['A4', 300], ['A4', 180], ['B4', 180], ['A4', 180], ['G4', 180], ['F4', 300], ['D4', 300],
      ['C4', 200], ['C4', 200], ['D4', 300], ['G4', 300], ['E4', 300], ['F4', 620],
    ],
  },
  {
    id: 'silent',
    title: 'Silent Night',
    notes: [
      ['G4', 480], ['A4', 220], ['G4', 340], ['E4', 680],
      ['G4', 480], ['A4', 220], ['G4', 340], ['E4', 680],
      ['D5', 520], ['D5', 300], ['B4', 680],
      ['C5', 520], ['C5', 300], ['G4', 680],
      ['A4', 480], ['A4', 260], ['C5', 420], ['B4', 260], ['A4', 340],
      ['G4', 480], ['A4', 220], ['G4', 340], ['E4', 680],
    ],
  },
];

export default function JinglePiano() {
  const [activeNote, setActiveNote] = useState(null);
  const [playingSong, setPlayingSong] = useState(null);
  const [tempo, setTempo] = useState(1);
  const [recent, setRecent] = useState([]);
  const timersRef = useRef([]);

  const stopSong = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setPlayingSong(null);
    setActiveNote(null);
  };

  const triggerNote = (noteObj) => {
    if (!noteObj) return;
    playBellNote(noteObj.freq, 0.9, 0.14);
    setActiveNote(noteObj.note);
    setRecent((prev) => [noteObj.note, ...prev].slice(0, 8));
    setTimeout(() => {
      setActiveNote((curr) => (curr === noteObj.note ? null : curr));
    }, 220);
  };

  const playSong = (song) => {
    stopSong();
    setPlayingSong(song.id);
    unlockAchievement('piano_play');
    let elapsed = 0;
    song.notes.forEach(([note, dur]) => {
      const id = setTimeout(() => {
        const keyObj = KEYS.find((k) => k.note === note);
        triggerNote(keyObj);
      }, elapsed);
      timersRef.current.push(id);
      elapsed += dur / tempo;
    });
    timersRef.current.push(
      setTimeout(() => setPlayingSong(null), elapsed + 200)
    );
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat) return;
      const hit = KEYS.find((k) => k.key.toLowerCase() === e.key.toLowerCase());
      if (hit) triggerNote(hit);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      stopSong();
    };
  }, []);

  return (
    <div className="experience-panel">
      <div className="hud-bar">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
          {SONGS.map((song) => (
            <button
              key={song.id}
              className={`btn btn-sm ${playingSong === song.id ? 'btn-primary' : 'btn-gold'}`}
              onClick={() => (playingSong === song.id ? stopSong() : playSong(song))}
            >
              {playingSong === song.id ? <Square size={13} /> : <Play size={13} />}
              {song.title}
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--text-secondary)' }}>
          <span>Tempo {tempo.toFixed(1)}x</span>
          <input
            type="range"
            min="0.7"
            max="1.5"
            step="0.1"
            value={tempo}
            onChange={(e) => setTempo(parseFloat(e.target.value))}
            style={{ width: 96, accentColor: '#d9b166' }}
          />
        </label>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          minHeight: 34,
          padding: '6px 12px',
          borderRadius: 12,
          background: 'var(--surface-inset)',
          border: '1px solid var(--border-subtle)',
          marginBottom: 14,
          overflow: 'hidden',
        }}
      >
        <span style={{ fontSize: 12, color: 'var(--text-muted)', marginRight: 6 }}>Notes:</span>
        {recent.length === 0 ? (
          <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Press A–L, ; or click a key</span>
        ) : (
          recent.map((n, i) => (
            <span
              key={i}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                padding: '3px 9px',
                borderRadius: 999,
                background: i === 0 ? 'var(--gold-soft)' : 'rgba(255,255,255,0.05)',
                color: i === 0 ? '#f0cf8e' : 'var(--text-secondary)',
              }}
            >
              {n}
            </span>
          ))
        )}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${KEYS.length}, minmax(48px, 1fr))`,
          gap: 8,
          overflowX: 'auto',
          padding: '8px 4px 10px',
        }}
      >
        {KEYS.map((k) => {
          const isOn = activeNote === k.note;
          return (
            <button
              key={k.note}
              onPointerDown={() => triggerNote(k)}
              style={{
                height: 220,
                borderRadius: '10px 10px 16px 16px',
                border: isOn ? '1px solid #f0cf8e' : '1px solid rgba(255,250,240,0.14)',
                background: isOn
                  ? 'linear-gradient(180deg, #f4dca2 0%, #d9b166 100%)'
                  : 'linear-gradient(180deg, #f6f1e7 0%, #dcd4c5 100%)',
                color: '#171c19',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                alignItems: 'center',
                gap: 6,
                paddingBottom: 16,
                cursor: 'pointer',
                transform: isOn ? 'translateY(4px)' : 'translateY(0)',
                boxShadow: isOn
                  ? '0 4px 20px rgba(217, 177, 102, 0.42)'
                  : '0 8px 16px rgba(0, 0, 0, 0.4)',
                transition: 'all 100ms ease',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700 }}>{k.note}</span>
              <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 6, background: 'rgba(20, 28, 24, 0.12)', color: '#323a35', fontWeight: 600 }}>
                {k.key}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
