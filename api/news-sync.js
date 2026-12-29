/**
 * Vercel Serverless Function: /api/news-sync
 * Scheduled via vercel.json Cron Jobs (every 30-60 mins) & Admin Manual Trigger.
 * 
 * Fetches latest local news for "Sheikhpura Bihar" from Google News RSS and
 * any connected Sheikhpura Facebook Page RSS bridges.
 * Implements Auto-Remove Sync Logic: tags items with sourceFeedUrl and sourceGuid.
 */

// Helper to decode HTML entities
function decodeHtmlEntities(str = '') {
  return str
    .replace(/<!\[CDATA\[(.*?)\]\]>/gs, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .trim();
}

// Strip HTML tags
function stripHtml(html = '') {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}

// Simple hash for unique IDs
function simpleHash(str = '') {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

// Determine category based on keywords
function detectCategory(text = '') {
  const lower = text.toLowerCase();
  if (lower.includes('सड़क') || lower.includes('बस') || lower.includes('ट्रेन') || lower.includes('रेल') || lower.includes('ट्रैफिक') || lower.includes('बाईपास') || lower.includes('जाम')) {
    return 'यातायात / Roads';
  }
  if (lower.includes('अस्पताल') || lower.includes('डॉक्टर') || lower.includes('स्वास्थ्य') || lower.includes('दवा') || lower.includes('मरीज') || lower.includes('सदर अस्पताल') || lower.includes('रोग')) {
    return 'स्वास्थ्य / Health';
  }
  if (lower.includes('किसान') || lower.includes('मंडी') || lower.includes('फसल') || lower.includes('गेहूं') || lower.includes('धान') || lower.includes('खाद') || lower.includes('कृषि')) {
    return 'कृषि / Agriculture';
  }
  if (lower.includes('बिजली') || lower.includes('पानी') || lower.includes('वार्ड') || lower.includes('नगर परिषद') || lower.includes('कचरा') || lower.includes('नाली') || lower.includes('समस्या')) {
    return 'जनसमस्या / Civic Issue';
  }
  if (lower.includes('मेला') || lower.includes('पूजा') || lower.includes('उत्सव') || lower.includes('दंगल') || lower.includes('खेल') || lower.includes('समारोह')) {
    return 'शहर का कार्यक्रम / City Event';
  }
  return 'विकास / Infrastructure';
}

// Parse single RSS XML item
function parseRssItem(itemXml, feedUrl, defaultSourceName) {
  const getTagValue = (tag) => {
    const match = itemXml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
    return match ? decodeHtmlEntities(match[1]) : '';
  };

  const getSourceAttr = () => {
    const match = itemXml.match(/<source[^>]*url=["']([^"']*)["'][^>]*>([\s\S]*?)<\/source>/i);
    if (match) {
      return { url: match[1], name: decodeHtmlEntities(match[2]) };
    }
    return null;
  };

  const rawTitle = getTagValue('title');
  const rawLink = getTagValue('link') || getTagValue('guid');
  const rawGuid = getTagValue('guid') || rawLink;
  const rawPubDate = getTagValue('pubDate');
  const rawDescription = getTagValue('description');

  if (!rawTitle) return null;

  // Extract source from title if Google News style (e.g. "Headline - Source Name")
  let cleanTitle = stripHtml(rawTitle);
  let detectedSource = defaultSourceName;

  const sourceMeta = getSourceAttr();
  if (sourceMeta && sourceMeta.name) {
    detectedSource = sourceMeta.name;
  } else if (cleanTitle.includes(' - ')) {
    const parts = cleanTitle.split(' - ');
    if (parts.length > 1) {
      const possibleSource = parts.pop().trim();
      cleanTitle = parts.join(' - ').trim();
      detectedSource = possibleSource || defaultSourceName;
    }
  }

  const cleanDesc = stripHtml(rawDescription);
  const parsedDate = rawPubDate ? new Date(rawPubDate) : new Date();
  const dateStr = !isNaN(parsedDate.getTime()) 
    ? parsedDate.toISOString().split('T')[0] 
    : new Date().toISOString().split('T')[0];
  const publishedAt = !isNaN(parsedDate.getTime()) 
    ? parsedDate.toISOString() 
    : new Date().toISOString();

  const id = `auto-rss-${simpleHash(rawGuid || rawLink || cleanTitle)}`;

  return {
    id,
    headline: cleanTitle,
    englishTitle: '',
    category: detectCategory(cleanTitle + ' ' + cleanDesc),
    date: dateStr,
    publishedAt,
    author: detectedSource,
    sourceName: `${detectedSource} (Verified Feed)`,
    sourceUrl: rawLink || feedUrl,
    sourceFeedUrl: feedUrl,
    sourceGuid: rawGuid || rawLink || id,
    isTrustedSource: true,
    isAutoFetched: true,
    status: 'approved',
    likes: Math.floor(10 + Math.random() * 45),
    description: cleanDesc.length > 30 ? cleanDesc : `${cleanTitle} - अधिक जानकारी के लिए मूल स्रोत लिंक देखें।`,
    imageUrl: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80'
  };
}

// Fetch and parse an RSS feed
async function fetchAndParseRss(feedUrl, sourceName) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(feedUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) SheikhpuraConnect/2.0 NewsBot'
      }
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      console.warn(`Feed fetch returned status ${response.status} for ${feedUrl}`);
      return { feedUrl, items: [], currentGuids: [], error: `HTTP ${response.status}` };
    }

    const xmlText = await response.text();
    const itemMatches = xmlText.match(/<item[\s\S]*?<\/item>/gi) || [];

    const items = [];
    const currentGuids = [];

    for (const itemXml of itemMatches.slice(0, 15)) {
      const parsed = parseRssItem(itemXml, feedUrl, sourceName);
      if (parsed) {
        items.push(parsed);
        currentGuids.push(parsed.sourceGuid);
      }
    }

    return {
      feedUrl,
      items,
      currentGuids,
      totalFound: items.length
    };
  } catch (err) {
    console.error(`Error fetching RSS feed ${feedUrl}:`, err.message);
    return { feedUrl, items: [], currentGuids: [], error: err.message };
  }
}

export default async function handler(req, res) {
  // Allow CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // Collect feeds to sync
    const feedsToSync = [
      {
        url: 'https://news.google.com/rss/search?q=Sheikhpura+Bihar&hl=hi&gl=IN&ceid=IN:hi',
        name: 'Google News Sheikhpura (दैनिक भास्कर / प्रभात खबर / लाइव हिंदुस्तान)'
      }
    ];

    // Optional additional custom feeds passed via query or body
    let customFeeds = [];
    if (req.query?.feed) {
      customFeeds.push({ url: req.query.feed, name: req.query.name || 'Custom RSS Feed' });
    }
    if (req.body?.feeds && Array.isArray(req.body.feeds)) {
      for (const f of req.body.feeds) {
        if (f.url && f.active !== false) {
          customFeeds.push({ url: f.url, name: f.name || 'External Feed' });
        }
      }
    }

    const allFeeds = [...feedsToSync, ...customFeeds];
    const syncResults = [];
    let allNewItems = [];

    for (const feed of allFeeds) {
      const result = await fetchAndParseRss(feed.url, feed.name);
      syncResults.push({
        feedUrl: feed.url,
        feedName: feed.name,
        count: result.items.length,
        currentGuids: result.currentGuids,
        error: result.error || null
      });
      allNewItems.push(...result.items);
    }

    // Deduplicate items by headline or guid
    const seen = new Set();
    const uniqueItems = [];
    for (const it of allNewItems) {
      const key = it.headline.toLowerCase().trim();
      if (!seen.has(key)) {
        seen.add(key);
        uniqueItems.push(it);
      }
    }

    return res.status(200).json({
      success: true,
      syncedAt: new Date().toISOString(),
      totalItems: uniqueItems.length,
      feeds: syncResults,
      items: uniqueItems
    });
  } catch (error) {
    console.error('Serverless news-sync error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Internal server error while syncing news'
    });
  }
}
