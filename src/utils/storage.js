const PREFIX = 'noel_arcade_v2_';

export const ACHIEVEMENTS = [
  { id: 'first_open', title: 'Holiday Explorer', desc: 'Open your first experience', xp: 25 },
  { id: 'five_open', title: 'Arcade Wanderer', desc: 'Visit 5 different experiences', xp: 60 },
  { id: 'catcher_150', title: 'Sleigh Reflexes', desc: 'Score 150+ in Gift Catcher', xp: 80 },
  { id: 'rooftop_200', title: 'Chimney Sniper', desc: 'Score 200+ in Rooftop Delivery', xp: 80 },
  { id: 'quiz_100', title: 'Holiday Scholar', desc: 'Score 100+ in Trivia & Emoji Quiz', xp: 75 },
  { id: 'card_export', title: 'Greeting Artist', desc: 'Download a custom greeting card PNG', xp: 50 },
  { id: 'advent_open', title: 'Curious Elf', desc: 'Open a surprise door in the Advent Calendar', xp: 35 },
  { id: 'piano_play', title: 'Bell Virtuoso', desc: 'Play a carol on the Jingle Music Box', xp: 45 },
  { id: 'santa_drawn', title: 'Party Organizer', desc: 'Draw Secret Santa pairs', xp: 50 },
  { id: 'nice_cert', title: 'Ledger Verified', desc: 'Complete the Naughty or Nice Scanner', xp: 40 },
];

export const RANKS = [
  { min: 0, title: 'Snow Rookie' },
  { min: 80, title: 'Workshop Intern' },
  { min: 180, title: 'Ribbon Specialist' },
  { min: 300, title: 'Sleigh Copilot' },
  { min: 450, title: 'Master Toymaker' },
  { min: 650, title: "Santa's Legend" },
];

export function getRank(xp) {
  let current = RANKS[0];
  let next = RANKS[1];
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].min) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  const progress = next
    ? Math.min(100, Math.round(((xp - current.min) / (next.min - current.min)) * 100))
    : 100;
  return { title: current.title, nextTitle: next?.title || null, nextMin: next?.min || null, progress };
}

export function loadData(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveData(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export function getBestScore(gameId) {
  const scores = loadData('scores', {});
  return scores[gameId] ?? null;
}

export function saveBestScore(gameId, score) {
  const scores = loadData('scores', {});
  if (scores[gameId] == null || score > scores[gameId]) {
    scores[gameId] = score;
    saveData('scores', scores);
    return true;
  }
  return false;
}

export function getAllScores() {
  return loadData('scores', {});
}

export function getUnlockedAchievements() {
  return loadData('achievements', []);
}

export function unlockAchievement(id) {
  const ach = ACHIEVEMENTS.find((a) => a.id === id);
  if (!ach) return null;
  const current = getUnlockedAchievements();
  if (current.includes(id)) return null;
  const next = [...current, id];
  saveData('achievements', next);
  addXp(ach.xp);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('noel:achievement', { detail: ach }));
  }
  return ach;
}

export function getXp() {
  return Number(loadData('xp', 0)) || 0;
}

export function addXp(amount) {
  const next = getXp() + amount;
  saveData('xp', next);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('noel:xp', { detail: next }));
  }
  return next;
}

export function markVisited(gameId) {
  const visited = loadData('visited', []);
  if (!visited.includes(gameId)) {
    const next = [...visited, gameId];
    saveData('visited', next);
    if (next.length >= 1) unlockAchievement('first_open');
    if (next.length >= 5) unlockAchievement('five_open');
  }
  pushRecent(gameId);
}

export function getFavorites() {
  return loadData('favorites', []);
}

export function toggleFavorite(gameId) {
  const current = getFavorites();
  const exists = current.includes(gameId);
  const next = exists ? current.filter((id) => id !== gameId) : [gameId, ...current];
  saveData('favorites', next);
  return next;
}

export function getRecent() {
  return loadData('recent', []);
}

export function pushRecent(gameId) {
  const current = getRecent().filter((id) => id !== gameId);
  const next = [gameId, ...current].slice(0, 6);
  saveData('recent', next);
  return next;
}
