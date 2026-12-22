import { useEffect, useState } from 'react';
import { Lightbulb, RotateCcw, Scissors, Trophy } from 'lucide-react';
import { sfx } from '../utils/sound';
import { getBestScore, saveBestScore, unlockAchievement } from '../utils/storage';

const EMOJI_QUESTIONS = [
  { prompt: '🏠👦😱🎄', hint: 'A boy left behind accidentally defends his house.', options: ['Home Alone', 'Elf', 'The Polar Express', 'Jingle All the Way'], answer: 0 },
  { prompt: '🚂❄️🎫🎅', hint: 'A midnight train ride straight to the North Pole.', options: ['Klaus', 'The Polar Express', 'Frozen', 'Arthur Christmas'], answer: 1 },
  { prompt: '💚😠🐕🎄', hint: 'He tried to steal Christmas from Whoville.', options: ['A Christmas Carol', 'Gremlins', 'The Grinch', 'Krampus'], answer: 2 },
  { prompt: '🧝‍♂️🍝🍁🗽', hint: 'Raised at the North Pole, he travels to New York.', options: ['The Santa Clause', 'Elf', 'Jack Frost', 'Miracle on 34th'], answer: 1 },
  { prompt: '👻⛓️🎩🪙', hint: 'Three spirits visit a grumpy miser on Christmas Eve.', options: ['A Christmas Carol', 'Noelle', 'Love Actually', 'The Holiday'], answer: 0 },
  { prompt: '🔔🎶🛷❄️', hint: 'One of the most famous winter sleighing songs.', options: ['Silent Night', 'Jingle Bells', 'Deck the Halls', 'O Holy Night'], answer: 1 },
  { prompt: '✉️🏔️🧑‍🔧🎁', hint: 'A postman befriends a reclusive toymaker in Smeerensburg.', options: ['Klaus', 'Rise of the Guardians', 'Fred Claus', 'Scrooged'], answer: 0 },
  { prompt: '❄️👸⛄🎶', hint: 'Two royal sisters and a snowman who loves warm hugs.', options: ['Narnia', 'Frozen', 'Brave', 'Tangled'], answer: 1 },
];

const TRIVIA_QUESTIONS = [
  { prompt: 'Which country started the tradition of decorating a Christmas tree?', hint: 'Central Europe in the 16th century.', options: ['France', 'Germany', 'Norway', 'Austria'], answer: 1 },
  { prompt: 'In "The Twelve Days of Christmas", how many gifts are given in total?', hint: 'More than 300!', options: ['78', '144', '264', '364'], answer: 3 },
  { prompt: 'Which reindeer is NOT one of the original eight named in 1823?', hint: 'He joined in a 1939 storybook.', options: ['Dasher', 'Prancer', 'Rudolph', 'Blitzen'], answer: 2 },
  { prompt: 'What brand popularized the modern red-suited image of Santa in the 1930s?', hint: 'A famous soft drink company.', options: ['Pepsi', 'Coca-Cola', 'Starbucks', 'Dr Pepper'], answer: 1 },
  { prompt: 'In Japan, what surprising food is famously eaten on Christmas Eve?', hint: 'A classic 1974 marketing campaign.', options: ['Ramen', 'KFC Fried Chicken', 'Pizza', 'Tempura'], answer: 1 },
  { prompt: 'Which city hosts the famous Rockefeller Center Christmas tree?', hint: 'US East Coast metropolis.', options: ['Chicago', 'Boston', 'New York City', 'Seattle'], answer: 2 },
  { prompt: 'How many points does a traditional snowflake always have?', hint: 'Think hexagons.', options: ['4', '6', '8', '12'], answer: 1 },
  { prompt: 'What color were Santa’s robes originally often depicted as before red?', hint: 'A cool evergreen hue.', options: ['Green', 'Purple', 'Yellow', 'Grey'], answer: 0 },
];

export default function EmojiQuiz({ onScoreChange }) {
  const [mode, setMode] = useState('emoji');
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [picked, setPicked] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [eliminated, setEliminated] = useState([]);
  const [usedFifty, setUsedFifty] = useState(false);
  const [history, setHistory] = useState([]);
  const [done, setDone] = useState(false);
  const [best, setBest] = useState(getBestScore('emoji-quiz') || 0);

  const questions = mode === 'emoji' ? EMOJI_QUESTIONS : TRIVIA_QUESTIONS;
  const current = questions[index];

  useEffect(() => {
    if (done || picked !== null) return;
    const timer = setTimeout(() => {
      if (timeLeft <= 1) {
        setTimeLeft(0);
        setPicked(-1);
        setStreak(0);
        setHistory((h) => [
          ...h,
          { prompt: current.prompt, correct: false, answer: current.options[current.answer] },
        ]);
        sfx.wrong();
      } else {
        setTimeLeft((t) => t - 1);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, picked, done, current]);

  const restart = (newMode = mode) => {
    sfx.click();
    setMode(newMode);
    setIndex(0);
    setScore(0);
    setStreak(0);
    setTimeLeft(15);
    setPicked(null);
    setShowHint(false);
    setEliminated([]);
    setUsedFifty(false);
    setHistory([]);
    setDone(false);
  };

  const useFiftyFifty = () => {
    if (usedFifty || picked !== null) return;
    sfx.click();
    setUsedFifty(true);
    const wrongs = current.options
      .map((_, i) => i)
      .filter((i) => i !== current.answer)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    setEliminated(wrongs);
  };

  const handlePick = (idx) => {
    if (picked !== null || eliminated.includes(idx)) return;
    setPicked(idx);
    const ok = idx === current.answer;
    setHistory((h) => [...h, { prompt: current.prompt, correct: ok, answer: current.options[current.answer] }]);
    if (ok) {
      sfx.correct();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      const pts = 20 + timeLeft * 2 + (showHint ? 0 : 10);
      setScore((s) => s + pts);
    } else {
      sfx.wrong();
      setStreak(0);
    }
  };

  const next = () => {
    sfx.click();
    if (index + 1 >= questions.length) {
      setDone(true);
      const isNew = saveBestScore('emoji-quiz', score);
      if (score >= 100) unlockAchievement('quiz_100');
      if (isNew && onScoreChange) onScoreChange();
      setBest(Math.max(getBestScore('emoji-quiz') || 0, score));
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
      setShowHint(false);
      setEliminated([]);
      setTimeLeft(15);
    }
  };

  return (
    <div className="experience-panel">
      <div className="hud-bar">
        <div className="tabs">
          <button className={`tab-btn ${mode === 'emoji' ? 'active' : ''}`} onClick={() => restart('emoji')}>
            Emoji Movies & Songs
          </button>
          <button className={`tab-btn ${mode === 'trivia' ? 'active' : ''}`} onClick={() => restart('trivia')}>
            Holiday Trivia
          </button>
        </div>

        <div className="hud-pills">
          <div className="hud-pill gold"><span>Score</span> {score}</div>
          <div className="hud-pill"><span>Streak</span> {streak}</div>
          <div className="hud-pill"><Trophy size={13} color="#d9b166" /><span>Best</span> {best}</div>
        </div>
      </div>

      {done ? (
        <div style={{ maxWidth: 640, margin: '8px auto 0' }}>
          <div style={{ textAlign: 'center', padding: '34px 20px', borderRadius: 18, background: 'var(--surface-inset)', border: '1px solid var(--border-subtle)', marginBottom: 18 }}>
            <h3 style={{ fontSize: 30, marginBottom: 8 }}>Quiz Complete</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 18 }}>
              Final Score: <strong style={{ color: '#f0cf8e' }}>{score}</strong> points · {history.filter((h) => h.correct).length}/{questions.length} right
            </p>
            <button className="btn btn-gold" onClick={() => restart(mode)}>
              <RotateCcw size={16} /> Play Again
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {history.map((h, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 14px',
                  borderRadius: 12,
                  background: 'var(--surface-inset)',
                  border: `1px solid ${h.correct ? 'rgba(78,163,127,0.4)' : 'rgba(200,62,55,0.35)'}`,
                  fontSize: 13.5,
                }}
              >
                <span style={{ color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {h.prompt}
                </span>
                <span style={{ color: h.correct ? '#7ac29e' : '#ff9c96', fontWeight: 600, flexShrink: 0 }}>
                  {h.answer}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ maxWidth: 680, margin: '8px auto 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>
            <span>Question {index + 1} of {questions.length}</span>
            <span style={{ fontFamily: 'var(--font-mono)', color: timeLeft <= 5 ? '#ff9c96' : '#f0cf8e' }}>
              00:{String(timeLeft).padStart(2, '0')}
            </span>
          </div>

          <div style={{ height: 5, borderRadius: 99, background: 'rgba(255,255,255,0.08)', overflow: 'hidden', marginBottom: 24 }}>
            <div style={{ height: '100%', width: `${(timeLeft / 15) * 100}%`, background: timeLeft <= 5 ? '#c83e37' : '#d9b166', transition: 'width 0.9s linear' }} />
          </div>

          <div style={{ padding: '32px 24px', borderRadius: 18, background: 'var(--surface-inset)', border: '1px solid var(--border-subtle)', textAlign: 'center', marginBottom: 20 }}>
            <p style={{ fontFamily: mode === 'emoji' ? 'inherit' : 'var(--font-display)', fontSize: mode === 'emoji' ? 48 : 24, lineHeight: 1.35, letterSpacing: mode === 'emoji' ? 8 : '-0.01em', color: 'var(--text-primary)' }}>
              {current.prompt}
            </p>
            {showHint && (
              <p style={{ marginTop: 14, fontSize: 13.5, color: '#f0cf8e' }}>Hint: {current.hint}</p>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 20 }}>
            {current.options.map((opt, idx) => {
              const isElim = eliminated.includes(idx);
              let bg = 'var(--surface-inset)';
              let border = 'var(--border-subtle)';
              if (picked !== null) {
                if (idx === current.answer) {
                  bg = 'rgba(45, 111, 85, 0.36)';
                  border = '#4ea37f';
                } else if (idx === picked) {
                  bg = 'rgba(200, 62, 55, 0.28)';
                  border = '#da4941';
                }
              }
              return (
                <button
                  key={opt}
                  onClick={() => handlePick(idx)}
                  disabled={picked !== null || isElim}
                  style={{
                    padding: '15px 18px',
                    borderRadius: 14,
                    border: `1px solid ${border}`,
                    background: bg,
                    color: 'var(--text-primary)',
                    fontSize: 14.5,
                    fontWeight: 500,
                    textAlign: 'left',
                    opacity: isElim ? 0.28 : 1,
                    textDecoration: isElim ? 'line-through' : 'none',
                    cursor: picked === null && !isElim ? 'pointer' : 'default',
                    transition: 'all 180ms ease',
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowHint(true)} disabled={showHint || picked !== null}>
                <Lightbulb size={14} /> Hint
              </button>
              <button className="btn btn-ghost btn-sm" onClick={useFiftyFifty} disabled={usedFifty || picked !== null}>
                <Scissors size={14} /> 50/50
              </button>
            </div>
            {picked !== null && (
              <button className="btn btn-primary" onClick={next}>
                {index + 1 >= questions.length ? 'See Results' : 'Next Question'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
