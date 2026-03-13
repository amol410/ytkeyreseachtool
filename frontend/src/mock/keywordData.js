import {
  seededRng, randomInt, randomFloat, randomPick,
  randomPickMultiple, generateTrend, estimateVolume
} from './seedRandom';

const PREFIXES = {
  autocomplete: 'abcdefghijklmnopqrstuvwxyz'.split(''),
  questions: ['how to', 'what is', 'why does', 'when to', 'where to find', 'can you', 'does', 'is', 'best way to', 'how do I'],
  longtail: [
    'for beginners', 'tutorial 2026', 'step by step', 'complete guide',
    'from scratch', 'in 10 minutes', 'for kids', 'advanced',
    'tips and tricks', 'masterclass', 'crash course', 'explained',
    'vs', 'review', 'top 10', 'best', 'free', 'online',
    'at home', 'without experience', 'for students', 'pro tips',
    'easy', 'fast', 'ultimate guide', 'cheat sheet'
  ],
  lsi: [],
  trending: []
};

const NICHE_WORDS = {
  gaming: ['gameplay', 'walkthrough', 'speedrun', 'tips', 'build', 'strategy', 'tier list', 'meta', 'guide', 'settings'],
  tech: ['review', 'unboxing', 'comparison', 'setup', 'tutorial', 'features', 'specs', 'benchmark', 'best', 'vs'],
  cooking: ['recipe', 'easy', 'homemade', 'healthy', 'quick', 'meal prep', 'budget', 'vegan', 'keto', 'air fryer'],
  fitness: ['workout', 'exercise', 'routine', 'at home', 'no equipment', 'beginner', 'challenge', 'transformation', 'diet', 'plan'],
  music: ['tutorial', 'cover', 'lesson', 'chords', 'tabs', 'backing track', 'jam', 'practice', 'beginner', 'theory'],
  education: ['explained', 'lecture', 'course', 'lesson', 'study', 'exam', 'notes', 'summary', 'introduction', 'basics'],
  general: ['tutorial', 'guide', 'review', 'how to', 'tips', 'best', '2026', 'complete', 'ultimate', 'top']
};

function detectNiche(keyword) {
  const kw = keyword.toLowerCase();
  for (const [niche, words] of Object.entries(NICHE_WORDS)) {
    if (niche === 'general') continue;
    if (words.some(w => kw.includes(w)) || kw.includes(niche)) return niche;
  }
  return 'general';
}

function getLsiWords(keyword) {
  const niche = detectNiche(keyword);
  const nicheWords = NICHE_WORDS[niche] || NICHE_WORDS.general;
  const words = keyword.toLowerCase().split(/\s+/);
  return nicheWords.filter(w => !words.includes(w));
}

export function generateKeywordMetrics(keyword) {
  const rng = seededRng(keyword);
  const searchVolume = estimateVolume(rng, keyword);
  const difficulty = randomInt(rng, 5, 95);
  const cpc = randomFloat(rng, 0.10, 12.50);
  const competition = difficulty > 60 ? 'High' : difficulty > 30 ? 'Medium' : 'Low';
  const trendData = generateTrend(rng, 12, searchVolume);
  const trendDirection = trendData[11] > trendData[0] * 1.1 ? 'Rising' : trendData[11] < trendData[0] * 0.9 ? 'Falling' : 'Stable';

  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];

  return {
    keyword,
    searchVolume,
    difficulty,
    cpc,
    competition,
    trendDirection,
    trendData: months.map((month, i) => ({
      month: `${month} ${i < 9 ? '2025' : '2026'}`,
      volume: trendData[i]
    })),
  };
}

export function generateSuggestions(keyword, type = 'autocomplete', count = 30) {
  const rng = seededRng(`${keyword}-${type}`);
  const suggestions = [];
  const kw = keyword.toLowerCase().trim();

  if (type === 'autocomplete') {
    const letters = [...PREFIXES.autocomplete].sort(() => rng() - 0.5);
    const suffixes = [
      ...letters.map(l => {
        const words = ['app', 'alternative', 'basics', 'best practices', 'course', 'comparison',
          'download', 'demo', 'examples', 'explained', 'free', 'for beginners', 'guide',
          'hacks', 'ideas', 'jobs', 'key concepts', 'latest', 'methods', 'new', 'online',
          'project', 'questions', 'resources', 'software', 'tools', 'update', 'version',
          'website', 'xpath', 'youtube', 'zero to hero'];
        return words.find(w => w.startsWith(l)) || `${l} guide`;
      }),
    ];

    for (let i = 0; i < Math.min(count, suffixes.length); i++) {
      const text = `${kw} ${suffixes[i]}`;
      const sRng = seededRng(text);
      suggestions.push({
        keyword: text,
        searchVolume: estimateVolume(sRng, text),
        difficulty: randomInt(sRng, 5, 90),
        cpc: randomFloat(sRng, 0.1, 10),
        competition: randomPick(sRng, ['Low', 'Medium', 'High']),
        trendDirection: randomPick(sRng, ['Rising', 'Falling', 'Stable']),
        wordCount: text.split(/\s+/).length,
      });
    }
  } else if (type === 'questions') {
    for (let i = 0; i < Math.min(count, PREFIXES.questions.length); i++) {
      const text = `${PREFIXES.questions[i]} ${kw}`;
      const sRng = seededRng(text);
      suggestions.push({
        keyword: text,
        searchVolume: estimateVolume(sRng, text),
        difficulty: randomInt(sRng, 5, 70),
        cpc: randomFloat(sRng, 0.1, 8),
        competition: randomPick(sRng, ['Low', 'Medium', 'High']),
        trendDirection: randomPick(sRng, ['Rising', 'Falling', 'Stable']),
        wordCount: text.split(/\s+/).length,
      });
    }
  } else if (type === 'longtail') {
    const suffixes = [...PREFIXES.longtail].sort(() => rng() - 0.5);
    for (let i = 0; i < Math.min(count, suffixes.length); i++) {
      const text = `${kw} ${suffixes[i]}`;
      const sRng = seededRng(text);
      suggestions.push({
        keyword: text,
        searchVolume: estimateVolume(sRng, text),
        difficulty: randomInt(sRng, 3, 55),
        cpc: randomFloat(sRng, 0.05, 6),
        competition: randomPick(sRng, ['Low', 'Medium']),
        trendDirection: randomPick(sRng, ['Rising', 'Falling', 'Stable']),
        wordCount: text.split(/\s+/).length,
      });
    }
  } else if (type === 'lsi') {
    const lsiWords = getLsiWords(kw);
    for (let i = 0; i < Math.min(count, lsiWords.length); i++) {
      const text = `${kw} ${lsiWords[i]}`;
      const sRng = seededRng(text);
      suggestions.push({
        keyword: text,
        searchVolume: estimateVolume(sRng, text),
        difficulty: randomInt(sRng, 10, 75),
        cpc: randomFloat(sRng, 0.1, 9),
        competition: randomPick(sRng, ['Low', 'Medium', 'High']),
        trendDirection: randomPick(sRng, ['Rising', 'Falling', 'Stable']),
        wordCount: text.split(/\s+/).length,
      });
    }
  } else if (type === 'trending') {
    const trendSuffixes = ['2026', 'new', 'latest', 'trending', 'viral', 'shorts', 'live', 'reaction', 'update', 'news',
      'AI', 'with AI', 'using ChatGPT', 'automation', 'no code', 'free course', 'certification', 'remote', 'side hustle', 'passive income'];
    const picked = trendSuffixes.sort(() => rng() - 0.5);
    for (let i = 0; i < Math.min(count, picked.length); i++) {
      const text = `${kw} ${picked[i]}`;
      const sRng = seededRng(text);
      suggestions.push({
        keyword: text,
        searchVolume: estimateVolume(sRng, text),
        difficulty: randomInt(sRng, 10, 80),
        cpc: randomFloat(sRng, 0.2, 12),
        competition: randomPick(sRng, ['Low', 'Medium', 'High']),
        trendDirection: 'Rising',
        wordCount: text.split(/\s+/).length,
      });
    }
  }

  return suggestions;
}

export function generateKeywordClusters(keyword) {
  const rng = seededRng(`clusters-${keyword}`);
  const niche = detectNiche(keyword);
  const nicheWords = NICHE_WORDS[niche] || NICHE_WORDS.general;

  const clusterNames = [
    `${keyword} Basics`,
    `${keyword} Advanced`,
    `${keyword} Tools & Resources`,
    `${keyword} Tips & Tricks`,
    `${keyword} Comparisons`,
    `How to ${keyword}`,
    `${keyword} for Professionals`,
    `${keyword} Trends`,
  ];

  return clusterNames.slice(0, randomInt(rng, 4, 8)).map(name => {
    const clusterRng = seededRng(name);
    const keywords = randomPickMultiple(clusterRng, nicheWords, randomInt(clusterRng, 3, 8))
      .map(w => {
        const text = `${keyword} ${w}`;
        const kwRng = seededRng(text);
        return {
          keyword: text,
          searchVolume: estimateVolume(kwRng, text),
          difficulty: randomInt(kwRng, 5, 90),
        };
      });

    return {
      name,
      keywords,
      totalVolume: keywords.reduce((sum, k) => sum + k.searchVolume, 0),
      avgDifficulty: Math.round(keywords.reduce((sum, k) => sum + k.difficulty, 0) / keywords.length),
      keywordCount: keywords.length,
    };
  });
}
