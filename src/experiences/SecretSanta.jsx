import { useState } from 'react';
import { Eye, EyeOff, Plus, Shuffle, Trash2 } from 'lucide-react';
import { sfx } from '../utils/sound';
import { loadData, saveData, unlockAchievement } from '../utils/storage';

function derange(names) {
  for (let attempt = 0; attempt < 50; attempt++) {
    const shuffled = [...names];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    if (names.every((n, idx) => n !== shuffled[idx])) {
      return names.map((giver, idx) => ({ giver, receiver: shuffled[idx], revealed: false }));
    }
  }
  return names.map((giver, idx) => ({
    giver,
    receiver: names[(idx + 1) % names.length],
    revealed: false,
  }));
}

export default function SecretSanta() {
  const [people, setPeople] = useState(() => loadData('secret_people', ['Aarav', 'Riya', 'Kabir', 'Meera']));
  const [input, setInput] = useState('');
  const [budget, setBudget] = useState(() => loadData('secret_budget', '₹500'));
  const [pairs, setPairs] = useState([]);
  const [error, setError] = useState('');

  const addPerson = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    if (people.some((p) => p.toLowerCase() === trimmed.toLowerCase())) {
      setError('That name is already in the circle.');
      return;
    }
    sfx.click();
    const next = [...people, trimmed];
    setPeople(next);
    saveData('secret_people', next);
    setInput('');
    setError('');
    setPairs([]);
  };

  const removePerson = (name) => {
    sfx.click();
    const next = people.filter((p) => p !== name);
    setPeople(next);
    saveData('secret_people', next);
    setPairs([]);
  };

  const generate = () => {
    if (people.length < 3) {
      setError('Add at least 3 people to draw Secret Santa pairs.');
      return;
    }
    sfx.catchStar();
    unlockAchievement('santa_drawn');
    setError('');
    setPairs(derange(people));
  };

  const toggleReveal = (idx) => {
    sfx.chime();
    setPairs((prev) =>
      prev.map((p, i) => (i === idx ? { ...p, revealed: !p.revealed } : p))
    );
  };

  return (
    <div className="experience-panel">
      <div className="split-layout">
        <div className="controls-stack">
          <form onSubmit={addPerson} className="control-group">
            <label className="field-label" htmlFor="santa-name">
              Add participants
            </label>
            <div style={{ display: 'flex', gap: 10 }}>
              <input
                id="santa-name"
                className="text-input"
                placeholder="Friend's name"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit" className="btn btn-spruce">
                <Plus size={16} /> Add
              </button>
            </div>
            {error && (
              <p style={{ marginTop: 8, fontSize: 13, color: '#ff9c96' }}>{error}</p>
            )}
          </form>

          <div className="control-group">
            <label className="field-label" htmlFor="santa-budget">
              Gift budget
            </label>
            <input
              id="santa-budget"
              className="text-input"
              value={budget}
              onChange={(e) => {
                setBudget(e.target.value);
                saveData('secret_budget', e.target.value);
              }}
            />
          </div>

          <div className="control-group">
            <span className="field-label">Group ({people.length})</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              {people.map((name) => (
                <span
                  key={name}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: 'var(--surface)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: 13.5,
                  }}
                >
                  {name}
                  <button
                    onClick={() => removePerson(name)}
                    aria-label={`Remove ${name}`}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      color: 'var(--text-secondary)',
                      cursor: 'pointer',
                      display: 'grid',
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </span>
              ))}
            </div>
            <button className="btn btn-gold" onClick={generate}>
              <Shuffle size={15} /> Draw Secret Santa Pairs
            </button>
          </div>
        </div>

        <div className="control-group" style={{ display: 'flex', flexDirection: 'column', minHeight: 240 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
            <span className="field-label" style={{ margin: 0 }}>
              Reveal Envelopes
            </span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Budget: {budget}</span>
          </div>

          {pairs.length === 0 ? (
            <div style={{ flex: 1, display: 'grid', placeItems: 'center', textAlign: 'center', padding: '24px 12px' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14, maxWidth: 300 }}>
                Click <strong>Draw Secret Santa Pairs</strong> to shuffle the list. Nobody can ever
                draw their own name.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {pairs.map((p, idx) => (
                <button
                  key={p.giver}
                  onClick={() => toggleReveal(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 16px',
                    borderRadius: 14,
                    border: p.revealed ? '1px solid var(--border-gold)' : '1px solid var(--border-subtle)',
                    background: p.revealed ? 'var(--gold-soft)' : 'var(--surface)',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 180ms ease',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{p.giver}</div>
                    <div
                      style={{
                        fontSize: 13,
                        color: p.revealed ? '#f0cf8e' : 'var(--text-muted)',
                      }}
                    >
                      {p.revealed ? `Buys a gift for → ${p.receiver}` : 'Tap to reveal match'}
                    </div>
                  </div>
                  {p.revealed ? <EyeOff size={16} color="#f0cf8e" /> : <Eye size={16} color="#828b85" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
