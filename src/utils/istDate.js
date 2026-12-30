// Utility for India Standard Time (IST, Asia/Kolkata) date and time calculations

export const getISTDateString = (d = new Date()) => {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(d);
};

export const getTomorrowISTDateString = (d = new Date()) => {
  const tomorrow = new Date(d.getTime() + 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(tomorrow);
};

export const getISTMinutes = (d = new Date()) => {
  const istStr = d.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour12: false });
  const parts = istStr.split(':');
  const hh = parseInt(parts[0], 10) || 0;
  const mm = parseInt(parts[1], 10) || 0;
  return hh * 60 + mm;
};

export const parseTimeToMinutes = (timeStr) => {
  if (!timeStr) return 0;
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = (match[3] || '').toUpperCase();
  if (period === 'PM' && hours < 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
};

export const isBusDepartedToday = (departureTime) => {
  const currentMinutes = getISTMinutes();
  const depMinutes = parseTimeToMinutes(departureTime);
  return currentMinutes > depMinutes;
};

export const formatISTDisplay = (dateString, language = 'hi') => {
  const today = getISTDateString();
  const tomorrow = getTomorrowISTDateString();

  if (dateString === today) {
    return language === 'hi' ? 'आज (Today)' : 'Today';
  }
  if (dateString === tomorrow) {
    return language === 'hi' ? 'कल (Tomorrow)' : 'Tomorrow';
  }

  try {
    const parts = dateString.split('-');
    if (parts.length === 3) {
      const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
      return d.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', {
        day: 'numeric',
        month: 'short'
      });
    }
  } catch {
    return dateString;
  }
  return dateString;
};

export const isOpenNow = (timingStr) => {
  if (!timingStr) return null;
  const lower = timingStr.toLowerCase();
  if (lower.includes('24x7') || lower.includes('24 घंटे') || lower.includes('24 hours') || lower.includes('24*7')) {
    return true;
  }

  const currentMinutes = getISTMinutes();
  const segments = timingStr.split(/&|,|\band\b/i);
  let matchedAnyRange = false;

  for (const seg of segments) {
    const match = seg.match(/(\d{1,2}(?::\d{2})?\s*(?:AM|PM|am|pm))\s*(?:-|to|से)\s*(\d{1,2}(?::\d{2})?\s*(?:AM|PM|am|pm))/);
    if (match) {
      matchedAnyRange = true;
      const normalize = (t) => {
        if (!t.includes(':')) {
          return t.replace(/(\d{1,2})\s*(AM|PM|am|pm)/i, '$1:00 $2');
        }
        return t;
      };
      const startMin = parseTimeToMinutes(normalize(match[1]));
      const endMin = parseTimeToMinutes(normalize(match[2]));

      if (startMin <= endMin) {
        if (currentMinutes >= startMin && currentMinutes <= endMin) return true;
      } else {
        if (currentMinutes >= startMin || currentMinutes <= endMin) return true;
      }
    }
  }

  return matchedAnyRange ? false : null;
};

