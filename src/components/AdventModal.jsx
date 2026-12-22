import { useEffect, useState } from 'react';
import { Gift, Sparkles, X } from 'lucide-react';
import { sfx } from '../utils/sound';
import { loadData, saveData, unlockAchievement } from '../utils/storage';

const SURPRISES = [
  'Hot cocoa tip: add a tiny pinch of cinnamon and sea salt for instant café magic.',
  'Challenge: send one genuine "appreciate you" text to a friend today.',
  'Fun fact: "Jingle Bells" was originally written for Thanksgiving in 1857.',
  'Movie pick: Klaus (2019) — cozy, gorgeous animation and surprisingly heartfelt.',
  'Cozy idea: open the Fireplace Study Room and do one focused 25-minute sprint.',
  'Fun fact: In Norway, families traditionally hide their brooms on Christmas Eve.',
  'Challenge: build your wildest gingerbread cottage and save it as a PNG.',
  'Fun fact: The word "Xmas" comes from the Greek letter Chi (X) for Christ.',
  'Music pick: press Auto-Play on "Silent Night" inside the Jingle Music Box.',
  'Bonus: you just earned a sparkle star for your Holiday Rank!',
  'Challenge: beat 150 points in Santa’s Gift Catcher on Blizzard difficulty.',
  'Fun fact: Rudolph was invented in 1939 as a coloring-book giveaway.',
  'Cozy tip: lower the lights, turn on Fireplace + Winter Wind, and relax.',
  'Fun fact: Over 30 million real Christmas trees are sold in the US each year.',
  'Challenge: score 100+ in Holiday Trivia without using a hint.',
  'Fun fact: In Iceland, 13 mischievous Yule Lads visit children before Dec 25.',
  'Sweet idea: draw Secret Santa pairs for your friends inside the Studio.',
  'Fun fact: Tinsel was once made from real spun silver in 1600s Germany.',
  'Challenge: create a Cream Card greeting and send it to family.',
  'Fun fact: "Silent Night" has been translated into over 300 languages.',
  'Cozy idea: shake the Snow Globe under the Aurora sky theme.',
  'Fun fact: The tallest cut Christmas tree ever displayed was 221 feet tall.',
  'Challenge: deliver 4+ gifts in a row on Rooftop Delivery.',
  'Fun fact: In Sweden, a giant straw Yule Goat is built every December.',
  'Merry Christmas! You made it to Day 25 — wishing you warmth, joy & wonder.',
];

export default function AdventModal({ onClose }) {
  const [opened, setOpened] = useState(() => loadData('advent_opened', []));
  const [selected, setSelected] = useState(null);
  const [todayDay] = useState(() => {
    const now = new Date();
    return now.getMonth() === 11 ? Math.min(25, now.getDate()) : null;
  });

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const openDay = (day) => {
    sfx.chime();
    setSelected(day);
    if (!opened.includes(day)) {
      const next = [...opened, day];
      setOpened(next);
      saveData('advent_opened', next);
      unlockAchievement('advent_open');
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="December Advent Calendar"
    >
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>December Advent Calendar</h3>
            <p className="modal-sub">
              Open any door for a daily holiday fact, challenge, or cozy tip ({opened.length}/25 unlocked).
            </p>
          </div>
          <button
            className="icon-btn"
            onClick={onClose}
            aria-label="Close December Advent Calendar"
          >
            <X size={16} />
          </button>
        </div>

        {selected && (
          <div className="advent-reveal">
            <div className="advent-reveal-badge">
              <Sparkles size={14} /> Day {selected}
            </div>
            <p>{SURPRISES[selected - 1]}</p>
          </div>
        )}

        <div className="advent-grid">
          {Array.from({ length: 25 }, (_, i) => i + 1).map((day) => {
            const isOpen = opened.includes(day);
            const isActive = selected === day;
            const isToday = day === todayDay;
            return (
              <button
                key={day}
                className={`advent-door ${isOpen ? 'opened' : ''} ${isActive ? 'active' : ''} ${isToday ? 'today' : ''}`}
                onClick={() => openDay(day)}
                aria-label={`Day ${day}${isToday ? ' (Today)' : ''}${isOpen ? ' (Opened)' : ''}`}
              >
                <span className="advent-num">{day}</span>
                {isOpen ? <Sparkles size={13} /> : <Gift size={13} opacity={0.8} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
