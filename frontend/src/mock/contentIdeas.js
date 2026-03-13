import { seededRng, randomInt, randomFloat, randomPick, randomPickMultiple } from './seedRandom';

const TITLE_PATTERNS = [
  '{Keyword} Complete Tutorial for Beginners ({year})',
  'Top 10 {Keyword} Tips You NEED to Know',
  '{Keyword} vs {Alt}: Which One Should You Choose?',
  'I Learned {Keyword} in 30 Days — Here\'s My Journey',
  'The Ultimate {Keyword} Crash Course | Zero to Hero',
  '{Keyword} Mistakes Every Beginner Makes (And How to Fix Them)',
  'How I Made ${amount} Using {Keyword}',
  '{Keyword} Projects for Your Portfolio ({year})',
  'Why {Keyword} is the Future | Expert Breakdown',
  '{Keyword} Roadmap: From Beginner to Expert in {months} Months',
  'Stop Learning {Keyword} the Wrong Way!',
  '{Keyword} Interview Questions | Top {count} You Must Know',
  'Build a Real {Keyword} Project From Scratch',
  '{Keyword} Deep Dive: What They Don\'t Tell You',
  'Is {Keyword} Worth Learning in {year}? Honest Review',
  '{Keyword} Automation: Save {hours} Hours Per Week',
  'Everything New in {Keyword} ({year} Update)',
  '{Keyword} for Kids | Easy Step-by-Step Guide',
  'Day in the Life of a {Keyword} Professional',
  'How to Get a Job with {Keyword} Skills (No Experience Needed)',
];

const TAG_POOL = [
  'tutorial', 'beginners', 'guide', 'howto', 'learn', 'course', 'tips',
  'tricks', 'explained', 'basics', 'advanced', 'pro', 'masterclass',
  '2026', 'best', 'free', 'online', 'complete', 'full', 'crash course',
  'step by step', 'easy', 'quick', 'new', 'latest', 'updated',
  'review', 'comparison', 'vs', 'alternative', 'setup', 'install',
  'project', 'portfolio', 'career', 'job', 'interview', 'certification'
];

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const TIME_SLOTS = ['6:00 AM', '8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'];

export function generateContentIdeas(keyword) {
  const rng = seededRng(`content-${keyword}`);
  const capitalizedKeyword = keyword.split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  const alternativeKeywords = [
    keyword.split(' ')[0] + ' alternative',
    keyword + ' pro',
    keyword + ' premium',
  ];

  const ideas = TITLE_PATTERNS.map((pattern, i) => {
    const ideaRng = seededRng(`idea-${keyword}-${i}`);
    const alt = randomPick(ideaRng, alternativeKeywords);
    const title = pattern
      .replace(/{Keyword}/g, capitalizedKeyword)
      .replace(/{Alt}/g, alt.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '))
      .replace(/{year}/g, '2026')
      .replace(/{amount}/g, randomPick(ideaRng, ['1,000', '5,000', '10,000', '50,000']))
      .replace(/{months}/g, randomPick(ideaRng, ['3', '6', '9', '12']))
      .replace(/{count}/g, randomPick(ideaRng, ['10', '15', '20', '25', '50']))
      .replace(/{hours}/g, randomPick(ideaRng, ['5', '10', '15', '20']));

    const types = ['Tutorial', 'Listicle', 'Review', 'Comparison', 'How-To', 'Case Study', 'Vlog', 'Project'];
    return {
      id: i + 1,
      title,
      type: randomPick(ideaRng, types),
      estimatedViews: randomInt(ideaRng, 5000, 2000000),
      difficulty: randomInt(ideaRng, 10, 90),
      competitionLevel: randomPick(ideaRng, ['Low', 'Medium', 'High']),
      relatedKeywords: randomPickMultiple(ideaRng, TAG_POOL, 4).map(t => `${keyword} ${t}`),
      suggestedLength: `${randomPick(ideaRng, ['5', '8', '10', '15', '20', '25', '30', '45'])} minutes`,
    };
  });

  return ideas;
}

export function generateTags(keyword) {
  const rng = seededRng(`tags-${keyword}`);
  const baseTags = [keyword, ...keyword.split(' ')];

  const generatedTags = TAG_POOL.map(tag => {
    const tagRng = seededRng(`${keyword}-${tag}`);
    if (tagRng() > 0.4) return `${keyword} ${tag}`;
    return null;
  }).filter(Boolean);

  return [...new Set([...baseTags, ...generatedTags])].slice(0, 35);
}

export function generateDescriptionTemplate(keyword) {
  const capitalizedKeyword = keyword.split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return `🔥 ${capitalizedKeyword} - Complete Guide (2026)

In this video, I'll show you everything you need to know about ${keyword}. Whether you're a complete beginner or looking to level up your skills, this comprehensive guide covers all the essentials.

📌 What you'll learn:
• Getting started with ${keyword}
• Key concepts and fundamentals
• Practical examples and demonstrations
• Tips and best practices for ${keyword}
• Common mistakes to avoid
• Advanced techniques

⏱️ Timestamps:
0:00 - Introduction
1:30 - What is ${capitalizedKeyword}?
5:00 - Getting Started
10:00 - Core Concepts
20:00 - Practical Examples
35:00 - Advanced Tips
45:00 - Summary & Next Steps

🔗 Resources mentioned:
• [Resource 1 Link]
• [Resource 2 Link]
• [Free ${capitalizedKeyword} Cheat Sheet]

📱 Connect with me:
• Twitter: @yourchannel
• Discord: [invite link]
• Website: yourwebsite.com

#${keyword.replace(/\s+/g, '')} #tutorial #${keyword.split(' ')[0]} #learning #2026

👍 If you found this helpful, please LIKE, SUBSCRIBE, and hit the notification bell!`;
}

export function generateUploadRecommendations(keyword) {
  const rng = seededRng(`upload-${keyword}`);
  return {
    bestDay: randomPick(rng, DAYS_OF_WEEK),
    bestTime: randomPick(rng, TIME_SLOTS),
    optimalLength: `${randomInt(rng, 8, 25)} minutes`,
    recommendedFrequency: randomPick(rng, ['2x per week', '3x per week', 'Weekly', 'Daily']),
    thumbnailTips: [
      'Use bold, readable text (max 3-4 words)',
      'Include a face with an expressive emotion',
      'Use high contrast colors (yellow/red on dark background)',
      'Keep it simple — avoid clutter',
    ],
    titleFormulas: [
      `How to [ACTION] with ${keyword.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} in [TIMEFRAME]`,
      `[NUMBER] ${keyword.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} Tips That Actually Work`,
      `${keyword.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} — The Complete [YEAR] Guide`,
      `Why Most People Fail at ${keyword.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} (And How to Fix It)`,
    ],
  };
}
