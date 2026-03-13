// Deterministic seeded PRNG using mulberry32
export function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

export function createRng(seed) {
  let state = seed | 0;
  return function () {
    state = (state + 0x6D2B79F5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededRng(keyword) {
  return createRng(hashString(keyword.toLowerCase().trim()));
}

// Utility functions using seeded RNG
export function randomInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function randomFloat(rng, min, max, decimals = 2) {
  return parseFloat((rng() * (max - min) + min).toFixed(decimals));
}

export function randomPick(rng, array) {
  return array[Math.floor(rng() * array.length)];
}

export function randomPickMultiple(rng, array, count) {
  const shuffled = [...array].sort(() => rng() - 0.5);
  return shuffled.slice(0, Math.min(count, array.length));
}

export function generateTrend(rng, months = 12, baseValue = 1000) {
  const trend = [];
  let value = baseValue;
  const direction = rng() > 0.5 ? 1 : -1;
  const volatility = rng() * 0.3 + 0.05;

  for (let i = 0; i < months; i++) {
    const change = (rng() - 0.4) * volatility * direction;
    value = Math.max(100, Math.round(value * (1 + change)));
    trend.push(value);
  }
  return trend;
}

// Generate a realistic search volume based on keyword characteristics
export function estimateVolume(rng, keyword) {
  const words = keyword.split(/\s+/).length;
  const baseRng = rng();

  // Shorter keywords tend to have higher volume
  if (words <= 2) {
    if (baseRng > 0.9) return randomInt(rng, 500000, 5000000);
    if (baseRng > 0.6) return randomInt(rng, 50000, 500000);
    return randomInt(rng, 5000, 50000);
  }
  if (words <= 4) {
    if (baseRng > 0.9) return randomInt(rng, 100000, 1000000);
    if (baseRng > 0.6) return randomInt(rng, 10000, 100000);
    return randomInt(rng, 1000, 10000);
  }
  // Long-tail
  if (baseRng > 0.8) return randomInt(rng, 10000, 100000);
  return randomInt(rng, 100, 10000);
}
