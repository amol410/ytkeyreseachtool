import { seededRng, randomInt, randomFloat, randomPick, randomPickMultiple } from './seedRandom';

const CHANNEL_POOL = [
  { name: 'TechWorld with Nana', avatar: 'TW' },
  { name: 'Traversy Media', avatar: 'TM' },
  { name: 'Fireship', avatar: 'FS' },
  { name: 'Programming with Mosh', avatar: 'PM' },
  { name: 'The Net Ninja', avatar: 'NN' },
  { name: 'Academind', avatar: 'AC' },
  { name: 'Web Dev Simplified', avatar: 'WD' },
  { name: 'freeCodeCamp', avatar: 'FC' },
  { name: 'CS Dojo', avatar: 'CD' },
  { name: 'Corey Schafer', avatar: 'CS' },
  { name: 'Tech With Tim', avatar: 'TT' },
  { name: 'Kevin Powell', avatar: 'KP' },
  { name: 'Ben Awad', avatar: 'BA' },
  { name: 'Theo - t3.gg', avatar: 'TH' },
  { name: 'Jack Herrington', avatar: 'JH' },
  { name: 'Matt Pocock', avatar: 'MP' },
  { name: 'ThePrimeagen', avatar: 'TP' },
  { name: 'ByteByteGo', avatar: 'BB' },
  { name: 'ArjanCodes', avatar: 'AR' },
  { name: 'Coding Train', avatar: 'CT' },
];

export function generateCompetitorData(keyword) {
  const rng = seededRng(`competitors-${keyword}`);
  const count = randomInt(rng, 5, 8);
  const channels = randomPickMultiple(rng, CHANNEL_POOL, count);

  return channels.map((ch, i) => {
    const chRng = seededRng(`${keyword}-${ch.name}`);
    const subscriberCount = randomInt(chRng, 50000, 15000000);
    const totalVideos = randomInt(chRng, 50, 2000);
    const avgViews = randomInt(chRng, 5000, 2000000);

    const topKeywords = generateChannelKeywords(chRng, keyword, randomInt(chRng, 5, 12));
    const overlapScore = randomInt(chRng, 20, 95);
    const uploadFrequency = randomPick(chRng, ['Daily', '3x/week', '2x/week', 'Weekly', 'Bi-weekly']);

    return {
      id: i + 1,
      name: ch.name,
      avatar: ch.avatar,
      subscriberCount,
      totalVideos,
      avgViews,
      topKeywords,
      overlapScore,
      uploadFrequency,
      estimatedRevenue: `$${randomInt(chRng, 1000, 500000).toLocaleString()}/mo`,
      topVideoViews: randomInt(chRng, avgViews * 5, avgViews * 50),
      channelAge: `${randomInt(chRng, 1, 12)} years`,
      avgEngagementRate: randomFloat(chRng, 1.5, 8.0),
    };
  });
}

function generateChannelKeywords(rng, baseKeyword, count) {
  const suffixes = [
    'tutorial', 'guide', 'course', 'for beginners', 'advanced',
    'tips', 'tricks', 'review', 'best practices', 'explained',
    'crash course', 'full course', '2026', 'project', 'examples',
    'interview questions', 'cheat sheet', 'roadmap', 'vs', 'setup'
  ];

  return randomPickMultiple(rng, suffixes, count).map(s => {
    const text = `${baseKeyword} ${s}`;
    const kwRng = seededRng(text);
    return {
      keyword: text,
      rank: randomInt(kwRng, 1, 20),
      estimatedViews: randomInt(kwRng, 1000, 500000),
    };
  });
}

export function generateGapAnalysis(keyword) {
  const rng = seededRng(`gap-${keyword}`);

  const opportunities = [
    { keyword: `${keyword} for beginners 2026`, difficulty: randomInt(rng, 10, 35), volume: randomInt(rng, 5000, 50000), status: 'Not Covered' },
    { keyword: `${keyword} vs alternatives`, difficulty: randomInt(rng, 15, 45), volume: randomInt(rng, 3000, 30000), status: 'Not Covered' },
    { keyword: `${keyword} project ideas`, difficulty: randomInt(rng, 20, 50), volume: randomInt(rng, 8000, 80000), status: 'Weak Coverage' },
    { keyword: `best ${keyword} tools`, difficulty: randomInt(rng, 25, 55), volume: randomInt(rng, 10000, 100000), status: 'Not Covered' },
    { keyword: `${keyword} interview questions`, difficulty: randomInt(rng, 30, 60), volume: randomInt(rng, 15000, 150000), status: 'Weak Coverage' },
    { keyword: `${keyword} mistakes to avoid`, difficulty: randomInt(rng, 10, 30), volume: randomInt(rng, 5000, 40000), status: 'Not Covered' },
    { keyword: `${keyword} portfolio`, difficulty: randomInt(rng, 15, 40), volume: randomInt(rng, 3000, 25000), status: 'Not Covered' },
    { keyword: `${keyword} automation`, difficulty: randomInt(rng, 20, 50), volume: randomInt(rng, 8000, 60000), status: 'Weak Coverage' },
  ];

  return randomPickMultiple(rng, opportunities, randomInt(rng, 4, 7));
}
