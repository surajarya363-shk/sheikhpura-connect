/**
 * Format relative time in Hindi or English
 * @param {string|number|Date} dateOrTimestamp - ISO string, date string, or timestamp
 * @param {string} lang - 'hi' or 'en'
 * @returns {string} Relative time string (e.g. "15 मिनट पहले" / "15m ago")
 */
export function formatTimeAgo(dateOrTimestamp, lang = 'hi') {
  if (!dateOrTimestamp) return '';

  let date;
  if (typeof dateOrTimestamp === 'number') {
    date = new Date(dateOrTimestamp);
  } else if (typeof dateOrTimestamp === 'string') {
    // If it's just YYYY-MM-DD, parse safely
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateOrTimestamp)) {
      const [year, month, day] = dateOrTimestamp.split('-').map(Number);
      date = new Date(year, month - 1, day, 12, 0, 0); // mid-day fallback
    } else {
      date = new Date(dateOrTimestamp);
    }
  } else if (dateOrTimestamp instanceof Date) {
    date = dateOrTimestamp;
  } else {
    return String(dateOrTimestamp);
  }

  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  // If time is slightly in the future or within 60s
  if (diffInSeconds < 60) {
    return lang === 'hi' ? 'अभी-अभी' : 'Just now';
  }

  const minutes = Math.floor(diffInSeconds / 60);
  if (minutes < 60) {
    return lang === 'hi' ? `${minutes} मिनट पहले` : `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return lang === 'hi' ? `${hours} घंटे पहले` : `${hours}h ago`;
  }

  const days = Math.floor(hours / 24);
  if (days < 7) {
    return lang === 'hi' ? `${days} दिन पहले` : `${days}d ago`;
  }

  const weeks = Math.floor(days / 7);
  if (weeks < 4) {
    return lang === 'hi' ? `${weeks} सप्ताह पहले` : `${weeks}w ago`;
  }

  const months = Math.floor(days / 30);
  if (months < 12) {
    return lang === 'hi' ? `${months} महीने पहले` : `${months}mo ago`;
  }

  const years = Math.floor(days / 365);
  return lang === 'hi' ? `${years} वर्ष पहले` : `${years}y ago`;
}
