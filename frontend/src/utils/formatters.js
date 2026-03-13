import { DIFFICULTY_RANGES } from './constants';

/**
 * Format a number with K/M suffixes.
 * 0-999: as-is, 1K-999K with 1 decimal, 1M+ with 1 decimal.
 */
export function formatNumber(n) {
  if (n == null || isNaN(n)) return '0';
  const num = Number(n);
  if (num < 1000) return num.toString();
  if (num < 1000000) {
    const val = (num / 1000).toFixed(1);
    return val.replace(/\.0$/, '') + 'K';
  }
  const val = (num / 1000000).toFixed(1);
  return val.replace(/\.0$/, '') + 'M';
}

/**
 * Format a number as USD currency ($X.XX).
 */
export function formatCurrency(n) {
  if (n == null || isNaN(n)) return '$0.00';
  return '$' + Number(n).toFixed(2);
}

/**
 * Format a date string as "MMM DD, YYYY".
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return '';
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();
  return `${month} ${day < 10 ? '0' + day : day}, ${year}`;
}

/**
 * Format a number as a percentage string ("X.X%").
 */
export function formatPercentage(n) {
  if (n == null || isNaN(n)) return '0.0%';
  return Number(n).toFixed(1) + '%';
}

/**
 * Format seconds into "MM:SS" or "H:MM:SS".
 */
export function formatDuration(seconds) {
  if (seconds == null || isNaN(seconds)) return '0:00';
  const totalSeconds = Math.floor(Number(seconds));
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;

  const paddedS = s.toString().padStart(2, '0');

  if (h > 0) {
    const paddedM = m.toString().padStart(2, '0');
    return `${h}:${paddedM}:${paddedS}`;
  }
  return `${m}:${paddedS}`;
}

/**
 * Get difficulty info (color, label, bgColor) based on a score (0-100).
 */
export function getDifficultyInfo(score) {
  if (score == null || isNaN(score)) {
    return { color: '#6b7280', label: 'Unknown', bgColor: 'rgba(107, 114, 128, 0.2)' };
  }

  const num = Number(score);

  for (const [, range] of Object.entries(DIFFICULTY_RANGES)) {
    if (num >= range.min && num <= range.max) {
      return {
        color: range.color,
        label: range.label,
        bgColor: range.color + '33',
      };
    }
  }

  return { color: '#6b7280', label: 'Unknown', bgColor: 'rgba(107, 114, 128, 0.2)' };
}
