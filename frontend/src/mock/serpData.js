import { seededRng, randomInt, randomFloat, randomPick } from './seedRandom';

const CHANNEL_NAMES = [
  'TechWorld', 'CodeMaster Pro', 'LearnWithJohn', 'The Digital Guide',
  'ProTech Reviews', 'SkillFactory', 'MasterClass Hub', 'Tutorial King',
  'EasyLearn Academy', 'The Knowledge Lab', 'Digital Nomad Tips',
  'Creative Studio', 'Expert Insights', 'Daily Tech News', 'Smart Learning',
  'BrightSide Tutorials', 'NextGen Academy', 'The Coding Train',
  'Fireship', 'Traversy Media', 'Net Ninja', 'Academind',
  'Kevin Powell', 'Web Dev Simplified', 'Programming with Mosh',
  'freeCodeCamp', 'CS Dojo', 'Corey Schafer', 'Sentdex', 'Tech With Tim'
];

const TITLE_TEMPLATES = [
  '{keyword} - Complete Guide ({year})',
  '{keyword} Tutorial for Beginners | Full Course',
  'Learn {keyword} in {duration} Minutes',
  '{keyword} Crash Course - Everything You Need to Know',
  'The BEST {keyword} Tutorial ({year} Edition)',
  '{keyword} Explained Simply | Step by Step',
  'I Tried {keyword} for 30 Days - Here\'s What Happened',
  '{keyword} Tips That Actually Work in {year}',
  'Master {keyword} - From Zero to Hero',
  '{keyword} | Complete Beginner\'s Guide',
  'Why {keyword} is Taking Over in {year}',
  '{keyword} - 10 Things I Wish I Knew Earlier',
  'Advanced {keyword} Techniques Nobody Talks About',
  '{keyword} Full Course - {duration}+ Hours of Content',
  'How I Used {keyword} to Make ${amount}',
];

function generateTitle(rng, keyword) {
  const template = randomPick(rng, TITLE_TEMPLATES);
  const year = randomPick(rng, ['2025', '2026']);
  const duration = randomPick(rng, ['10', '15', '20', '30', '45', '60']);
  const amount = randomPick(rng, ['1,000', '5,000', '10,000', '50,000']);

  const capitalizedKeyword = keyword.split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return template
    .replace(/{keyword}/g, capitalizedKeyword)
    .replace(/{year}/g, year)
    .replace(/{duration}/g, duration)
    .replace(/{amount}/g, amount);
}

function generatePublishDate(rng) {
  const daysAgo = randomInt(rng, 7, 730);
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
}

function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function generateSerpResults(keyword) {
  const rng = seededRng(`serp-${keyword}`);
  const results = [];

  for (let rank = 1; rank <= 10; rank++) {
    const rankRng = seededRng(`serp-${keyword}-${rank}`);
    const rankMultiplier = Math.max(0.2, 1 - (rank - 1) * 0.08);

    const viewBase = randomInt(rankRng, 10000, 5000000) * rankMultiplier;
    const viewCount = Math.round(viewBase);
    const likeRatio = randomFloat(rankRng, 0.02, 0.06);
    const commentRatio = randomFloat(rankRng, 0.001, 0.008);

    const durationSeconds = randomInt(rankRng, 180, 3600);
    const subscriberCount = randomInt(rankRng, 1000, 20000000);

    results.push({
      rank,
      videoId: `vid_${Math.abs(randomInt(rankRng, 100000, 999999))}`,
      title: generateTitle(rankRng, keyword),
      channel: randomPick(rankRng, CHANNEL_NAMES),
      viewCount,
      likeCount: Math.round(viewCount * likeRatio),
      commentCount: Math.round(viewCount * commentRatio),
      publishedDate: generatePublishDate(rankRng),
      duration: formatDuration(durationSeconds),
      durationSeconds,
      subscriberCount,
      thumbnailUrl: `https://picsum.photos/seed/${keyword.replace(/\s/g, '')}-${rank}/320/180`,
      estimatedMonthlyViews: Math.round(viewCount * randomFloat(rankRng, 0.05, 0.3)),
    });
  }

  // SERP metrics
  const avgViews = Math.round(results.reduce((s, r) => s + r.viewCount, 0) / results.length);
  const avgSubscribers = Math.round(results.reduce((s, r) => s + r.subscriberCount, 0) / results.length);
  const avgDuration = Math.round(results.reduce((s, r) => s + r.durationSeconds, 0) / results.length);

  const dates = results.map(r => new Date(r.publishedDate));
  const avgDaysAgo = Math.round(dates.reduce((s, d) => s + (Date.now() - d.getTime()) / 86400000, 0) / dates.length);

  return {
    results,
    metrics: {
      avgViews,
      avgSubscribers,
      avgDuration: formatDuration(avgDuration),
      avgVideoAge: `${Math.round(avgDaysAgo / 30)} months`,
      avgLikes: Math.round(results.reduce((s, r) => s + r.likeCount, 0) / results.length),
      avgComments: Math.round(results.reduce((s, r) => s + r.commentCount, 0) / results.length),
    },
    contentGaps: generateContentGaps(rng, keyword),
  };
}

function generateContentGaps(rng, keyword) {
  const gaps = [
    `No recent "${keyword}" video in the last 30 days — opportunity for fresh content`,
    `Most top videos are 15+ minutes — try a concise 5-minute version`,
    `Few videos target "${keyword} for beginners" — underserved audience`,
    `No shorts/vertical content for "${keyword}" in top results`,
    `Missing comparison content: "${keyword} vs alternatives"`,
    `Low engagement on existing content suggests room for better quality`,
    `No live/interactive content for this keyword`,
    `Most thumbnails lack text overlays — opportunity to stand out`,
  ];

  return randomPickMultiple(rng, gaps, randomInt(rng, 3, 5));
}
