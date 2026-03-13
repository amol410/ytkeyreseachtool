import { seededRng, randomInt, randomFloat, randomPick, generateTrend } from './seedRandom';

const TRENDING_KEYWORDS_BY_CATEGORY = {
  Gaming: [
    'GTA 6 gameplay', 'Fortnite season 8', 'Minecraft 1.22', 'Elden Ring DLC',
    'Valorant tips', 'Roblox codes', 'Palworld update', 'gaming setup 2026',
    'best gaming headset', 'PS6 rumors', 'Nintendo Switch 2', 'Call of Duty 2026',
    'Baldur\'s Gate 4', 'Zelda new game', 'Steam sale 2026', 'esports highlights',
    'indie games 2026', 'VR gaming setup', 'mobile gaming tips', 'speedrun world record'
  ],
  Tech: [
    'iPhone 17 review', 'best laptop 2026', 'AI tools for productivity', 'ChatGPT alternatives',
    'Claude AI tutorial', 'Samsung Galaxy S27', 'best budget phone', 'mechanical keyboard review',
    'home office setup', 'best monitor 2026', 'coding setup tour', 'Mac vs PC 2026',
    'smart home automation', 'best wireless earbuds', 'Tesla update 2026', 'AI image generator',
    'robot vacuum review', 'foldable phone 2026', 'Windows 12 features', 'best tablet 2026'
  ],
  Beauty: [
    'skincare routine 2026', 'best sunscreen', 'morning routine', 'makeup tutorial natural',
    'hair care routine', 'perfume collection', 'drugstore makeup', 'glass skin tutorial',
    'lip liner tutorial', 'nail art designs', 'curly hair routine', 'anti aging skincare',
    'korean skincare', 'foundation routine', 'eyebrow tutorial', 'self care routine',
    'body care routine', 'clean beauty brands', 'makeup dupes 2026', 'grwm aesthetic'
  ],
  Finance: [
    'passive income ideas 2026', 'crypto investing', 'stock market today', 'side hustle ideas',
    'how to save money', 'real estate investing', 'budget tips', 'financial freedom',
    'credit card rewards', 'retirement planning', 'ETF investing', 'dividend stocks',
    'make money online 2026', 'dropshipping 2026', 'forex trading', 'personal finance tips',
    'how to invest $1000', 'debt payoff strategy', 'AI trading bot', 'tax tips 2026'
  ],
  Education: [
    'study tips', 'learn python 2026', 'math explained', 'science experiments',
    'history documentary', 'english grammar', 'study with me', 'language learning tips',
    'college advice', 'scholarship tips', 'note taking methods', 'speed reading',
    'online courses free', 'data science roadmap', 'machine learning basics', 'physics explained',
    'chemistry tutorial', 'SAT prep 2026', 'IELTS preparation', 'productivity hacks'
  ],
  Entertainment: [
    'movie review 2026', 'netflix recommendations', 'celebrity news', 'book recommendations',
    'podcast setup guide', 'reaction video', 'storytelling tips', 'animation tutorial',
    'film making tips', 'stand up comedy', 'true crime documentary', 'conspiracy theories',
    'top 10 movies', 'TV show review', 'oscar predictions', 'viral tiktok compilation',
    'prank videos', 'talent show auditions', 'celebrity interview', 'behind the scenes'
  ],
  Music: [
    'guitar tutorial beginner', 'piano chords popular songs', 'singing tips', 'music production',
    'beat making tutorial', 'ukulele songs easy', 'drum lesson', 'music theory basics',
    'songwriting tips', 'home studio setup', 'vocal warmup', 'rap tutorial',
    'lo-fi music creation', 'DJ tutorial', 'best DAW 2026', 'mixing and mastering',
    'learn music theory', 'guitar riff easy', 'acoustic covers', 'how to read music'
  ],
  Sports: [
    'workout routine', 'basketball highlights', 'football analysis', 'MMA training',
    'soccer skills tutorial', 'gym motivation', 'running tips beginner', 'yoga for beginners',
    'tennis technique', 'swimming tutorial', 'boxing training', 'golf swing tips',
    'F1 highlights', 'Olympics 2026', 'cycling tips', 'calisthenics workout',
    'sports nutrition', 'marathon training', 'stretching routine', 'home gym setup'
  ],
  Cooking: [
    'easy dinner recipes', 'meal prep ideas', 'air fryer recipes', 'healthy breakfast',
    'baking for beginners', 'instant pot recipes', 'vegan meal plan', 'keto recipes',
    'budget meals', 'cooking hacks', 'homemade pasta', 'sourdough bread recipe',
    'smoothie recipes', 'chicken recipes easy', 'dessert recipes', 'japanese cooking',
    'indian curry recipe', 'BBQ tips', 'fermentation guide', 'knife skills tutorial'
  ],
  Travel: [
    'budget travel tips', 'backpacking Europe', 'Japan travel guide', 'best airlines 2026',
    'hotel review', 'travel packing tips', 'digital nomad guide', 'solo travel tips',
    'road trip ideas', 'travel photography', 'best beaches 2026', 'cruise review',
    'hidden gems Europe', 'Thailand travel guide', 'New York city guide', 'van life tour',
    'travel on a budget', 'airport tips', 'travel gear review', 'best travel credit cards'
  ]
};

export function generateTrendingKeywords(category = null) {
  const rng = seededRng(`trending-${category || 'all'}-2026`);
  let keywords = [];

  if (category && TRENDING_KEYWORDS_BY_CATEGORY[category]) {
    keywords = TRENDING_KEYWORDS_BY_CATEGORY[category].map(kw => buildTrendingEntry(kw, category, rng));
  } else {
    for (const [cat, kws] of Object.entries(TRENDING_KEYWORDS_BY_CATEGORY)) {
      const selected = kws.slice(0, 3);
      selected.forEach(kw => keywords.push(buildTrendingEntry(kw, cat, seededRng(`trending-${kw}`))));
    }
  }

  return keywords.sort((a, b) => b.growthRate - a.growthRate);
}

function buildTrendingEntry(keyword, category, rng) {
  const volume = randomInt(rng, 10000, 3000000);
  const growthRate = randomFloat(rng, 5, 500);
  const velocity = growthRate > 200 ? 'Breakout' : growthRate > 100 ? 'Fast' : growthRate > 50 ? 'Moderate' : 'Steady';
  const trendData = generateTrend(rng, 12, volume * 0.3);

  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];

  return {
    keyword,
    category,
    volume,
    growthRate,
    velocity,
    isBreakout: growthRate > 200,
    trendData: months.map((month, i) => ({
      month: `${month} ${i < 9 ? '2025' : '2026'}`,
      volume: trendData[i]
    })),
    difficulty: randomInt(rng, 15, 85),
    cpc: randomFloat(rng, 0.2, 8.0),
    competition: randomPick(rng, ['Low', 'Medium', 'High']),
  };
}

export function getCategories() {
  return Object.keys(TRENDING_KEYWORDS_BY_CATEGORY);
}
