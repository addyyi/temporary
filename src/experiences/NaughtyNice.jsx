import { useState } from 'react';
import { Award, RotateCcw, Sparkles } from 'lucide-react';
import { sfx } from '../utils/sound';
import { unlockAchievement } from '../utils/storage';

const QUESTIONS = [
  {
    q: 'Someone leaves one last slice of pizza in the box. You…',
    opts: [
      { text: 'Ask if anyone else wants it first', pts: 2 },
      { text: 'Split it in half cleanly', pts: 2 },
      { text: 'Take it silently and hide the box', pts: 0 },
    ],
  },
  {
    q: 'How quickly do you reply to friend messages?',
    opts: [
      { text: 'Right away or within an hour', pts: 2 },
      { text: 'Usually by the end of the day', pts: 1 },
      { text: 'I reply mentally and forget for 2 weeks', pts: 0 },
    ],
  },
  {
    q: 'Did you sneak a peek at any wrapped gifts this month?',
    opts: [
      { text: 'Never! I love surprises', pts: 2 },
      { text: 'Just shook one gently to guess', pts: 1 },
      { text: 'I practically X-rayed the whole tree', pts: 0 },
    ],
  },
  {
    q: 'A stranger drops their groceries in the rain. You…',
    opts: [
      { text: 'Jump straight in to help pick them up', pts: 2 },
      { text: 'Hand them a spare bag if I have one', pts: 1 },
      { text: 'Look away dramatically and speed-walk', pts: 0 },
    ],
  },
  {
    q: 'What is your ideal December contribution?',
    opts: [
      { text: 'Baking cookies & making people laugh', pts: 2 },
      { text: 'Handling the holiday playlist', pts: 1 },
      { text: 'Eating everyone else’s cookies', pts: 0 },
    ],
  },
];

export default function NaughtyNice() {
  const [name, setName] = useState('');
  const [step, setStep] = useState(-1); // -1 = intro, 0..4 = questions, 5 = scanning, 6 = result
  const [score, setScore] = useState(0);
  const [scanPct, setScanPct] = useState(0);

  const start = () => {
    sfx.click();
    setScore(0);
    setStep(0);
  };

  const answer = (pts) => {
    sfx.click();
    const nextScore = score + pts;
    setScore(nextScore);
    if (step + 1 < QUESTIONS.length) {
      setStep((s) => s + 1);
    } else {
      setStep(5);
      setScanPct(0);
      let pct = 0;
      const timer = setInterval(() => {
        pct += 8;
        setScanPct(Math.min(100, pct));
        if (pct >= 100) {
          clearInterval(timer);
          sfx.catchStar();
          unlockAchievement('nice_cert');
          setStep(6);
        }
      }, 95);
    }
  };

  const verdict =
    score >= 8
      ? { label: 'Officially Nice', tone: '#3f9974', note: 'Extra cocoa & top-tier wrapping guaranteed.' }
      : score >= 5
      ? { label: 'Nice-ish (Borderline)', tone: '#d9b166', note: 'Santa suggests one extra kind deed before Dec 25.' }
      : { label: 'Playfully Naughty', tone: '#c83e37', note: 'Charming chaos detected. Coal replaced with dark chocolate.' };

  const displayName = name.trim() || 'Honorary Elf';

  return (
    <div className="experience-panel">
      {step === -1 && (
        <div style={{ maxWidth: 460, margin: '28px auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: 30, marginBottom: 10 }}>North Pole Scanner</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 22 }}>
            Enter your name and answer five quick questions to reveal your official 2026 holiday
            standing.
          </p>
          <input
            className="text-input"
            placeholder="Your name (optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginBottom: 16, textAlign: 'center' }}
          />
          <button className="btn btn-primary" onClick={start}>
            <Sparkles size={16} /> Begin Scan
          </button>
        </div>
      )}

      {step >= 0 && step < QUESTIONS.length && (
        <div style={{ maxWidth: 620, margin: '12px auto' }}>
          <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 10 }}>
            Question {step + 1} of {QUESTIONS.length}
          </p>
          <h3 style={{ fontSize: 25, marginBottom: 22 }}>{QUESTIONS[step].q}</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {QUESTIONS[step].opts.map((o) => (
              <button
                key={o.text}
                onClick={() => answer(o.pts)}
                style={{
                  padding: '16px 20px',
                  borderRadius: 14,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--surface-inset)',
                  color: 'var(--text-primary)',
                  fontSize: 15,
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 180ms ease',
                }}
              >
                {o.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 5 && (
        <div style={{ maxWidth: 460, margin: '48px auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: 26, marginBottom: 10 }}>Scanning Elf Ledger…</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 20 }}>
            Cross-checking {displayName} against North Pole records
          </p>
          <div
            style={{
              height: 10,
              borderRadius: 99,
              background: 'rgba(255,255,255,0.08)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${scanPct}%`,
                background: 'linear-gradient(90deg, #d9b166, #c83e37)',
                transition: 'width 90ms linear',
              }}
            />
          </div>
          <p style={{ fontFamily: 'var(--font-mono)', marginTop: 12, color: '#f0cf8e' }}>
            {scanPct}%
          </p>
        </div>
      )}

      {step === 6 && (
        <div style={{ maxWidth: 560, margin: '10px auto', textAlign: 'center' }}>
          <div
            style={{
              padding: '38px 32px',
              borderRadius: 18,
              background: '#f5efe2',
              color: '#18211d',
              border: '2px solid #d9b166',
              boxShadow: '0 22px 50px rgba(0,0,0,0.5)',
              position: 'relative',
              marginBottom: 22,
            }}
          >
            <p
              style={{
                fontSize: 11,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#73654e',
                marginBottom: 10,
                fontWeight: 700,
              }}
            >
              Official North Pole Certificate · 2026
            </p>
            <h3 style={{ fontSize: 32, color: '#18211d', marginBottom: 6 }}>{displayName}</h3>
            <p style={{ fontSize: 14, color: '#5c5446', marginBottom: 18 }}>
              has been carefully reviewed by Santa’s Department of Cheer and placed on:
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 22px',
                borderRadius: 999,
                background: verdict.tone,
                color: '#fff9f0',
                fontWeight: 700,
                fontSize: 16,
                marginBottom: 14,
              }}
            >
              <Award size={18} /> {verdict.label}
            </div>
            <p style={{ fontSize: 13.5, color: '#4d463b' }}>{verdict.note}</p>
            <p style={{ fontSize: 12, color: '#7e735f', marginTop: 18, fontFamily: 'var(--font-mono)' }}>
              SCORE {score} / {QUESTIONS.length * 2}
            </p>
          </div>
          <button className="btn btn-ghost" onClick={start}>
            <RotateCcw size={15} /> Scan Someone Else
          </button>
        </div>
      )}
    </div>
  );
}
