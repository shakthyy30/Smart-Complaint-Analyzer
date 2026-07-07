/**
 * Rule-based NLP Engine for complaint classification.
 * Modular design: add new categories/rules by extending the RULES object.
 */

const RULES = {
  'Technical Issues': {
    keywords: [
      'wifi', 'internet', 'network', 'server', 'system', 'computer', 'laptop',
      'software', 'hardware', 'bug', 'error', 'crash', 'slow', 'connection',
      'website', 'app', 'application', 'database', 'login', 'password', 'access',
      'printer', 'projector', 'screen', 'monitor', 'keyboard', 'mouse', 'port',
      'cable', 'router', 'firewall', 'virus', 'malware', 'update', 'install',
    ],
    weight: 1,
  },
  'Canteen/Food Issues': {
    keywords: [
      'food', 'canteen', 'cafeteria', 'meal', 'lunch', 'dinner', 'breakfast',
      'eat', 'drink', 'water', 'hygiene', 'dirty', 'stale', 'taste', 'quality',
      'menu', 'price', 'expensive', 'cook', 'kitchen', 'utensil', 'plate',
      'vegetarian', 'vegan', 'allergy', 'portion', 'serving', 'staff', 'queue',
    ],
    weight: 1,
  },
  'Infrastructure Issues': {
    keywords: [
      'building', 'room', 'classroom', 'toilet', 'bathroom', 'washroom', 'lift',
      'elevator', 'stairs', 'parking', 'road', 'light', 'electricity', 'power',
      'ac', 'air conditioning', 'fan', 'heater', 'window', 'door', 'lock',
      'chair', 'table', 'desk', 'bench', 'floor', 'ceiling', 'wall', 'paint',
      'leak', 'pipe', 'water supply', 'drainage', 'garbage', 'cleaning',
      'maintenance', 'repair', 'broken', 'damaged', 'facility', 'lab',
    ],
    weight: 1,
  },
};

const PRIORITY_RULES = {
  High: [
    'urgent', 'immediately', 'critical', 'emergency', 'asap', 'serious',
    'dangerous', 'hazard', 'safety', 'severe', 'extreme', 'important',
    'cannot wait', 'right now', 'help', 'broken', 'not working', 'failed',
  ],
  Low: [
    'minor', 'small', 'whenever', 'eventually', 'suggestion', 'feedback',
    'improvement', 'nice to have', 'optional', 'low priority',
  ],
};

const SENTIMENT_RULES = {
  Negative: [
    'terrible', 'horrible', 'awful', 'bad', 'worst', 'hate', 'disgusting',
    'unacceptable', 'pathetic', 'useless', 'broken', 'failed', 'angry',
    'frustrated', 'disappointed', 'poor', 'waste', 'never', 'problem',
  ],
  Positive: [
    'good', 'great', 'excellent', 'amazing', 'wonderful', 'happy', 'satisfied',
    'thank', 'appreciate', 'helpful', 'resolved', 'fixed', 'working',
  ],
};

/**
 * Tokenize and normalize text
 */
const tokenize = (text) =>
  text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);

/**
 * Count keyword matches for a given token list against a keyword array
 */
const countMatches = (tokens, keywords) =>
  keywords.reduce((count, kw) => {
    const kwTokens = kw.split(' ');
    if (kwTokens.length === 1) return count + (tokens.includes(kw) ? 1 : 0);
    // Multi-word keyword: check as substring in original text
    return count;
  }, 0);

/**
 * Multi-word phrase matching on original text
 */
const countPhraseMatches = (text, keywords) =>
  keywords.reduce((count, kw) => count + (text.toLowerCase().includes(kw) ? 1 : 0), 0);

/**
 * Classify complaint into a category
 */
const classifyCategory = (text) => {
  const tokens = tokenize(text);
  const scores = {};

  for (const [category, rule] of Object.entries(RULES)) {
    const tokenScore = countMatches(tokens, rule.keywords);
    const phraseScore = countPhraseMatches(text, rule.keywords.filter((k) => k.includes(' ')));
    scores[category] = (tokenScore + phraseScore) * rule.weight;
  }

  const topCategory = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  return topCategory[1] > 0 ? topCategory[0] : 'General Complaints';
};

/**
 * Assign priority based on keywords
 */
const assignPriority = (text) => {
  if (countPhraseMatches(text, PRIORITY_RULES.High) > 0) return 'High';
  if (countPhraseMatches(text, PRIORITY_RULES.Low) > 0) return 'Low';
  return 'Medium';
};

/**
 * Detect sentiment
 */
const detectSentiment = (text) => {
  const negScore = countPhraseMatches(text, SENTIMENT_RULES.Negative);
  const posScore = countPhraseMatches(text, SENTIMENT_RULES.Positive);
  if (negScore > posScore) return 'Negative';
  if (posScore > negScore) return 'Positive';
  return 'Neutral';
};

/**
 * Extract top keywords from complaint text
 */
const extractKeywords = (text) => {
  const tokens = tokenize(text);
  const stopWords = new Set([
    'the', 'a', 'an', 'is', 'it', 'in', 'on', 'at', 'to', 'for', 'of',
    'and', 'or', 'but', 'not', 'with', 'this', 'that', 'are', 'was',
    'have', 'has', 'had', 'be', 'been', 'my', 'our', 'your', 'we', 'i',
    'me', 'he', 'she', 'they', 'do', 'did', 'does', 'very', 'so', 'as',
  ]);
  return [...new Set(tokens.filter((t) => t.length > 3 && !stopWords.has(t)))].slice(0, 8);
};

/**
 * Main analysis function — returns enriched complaint data
 */
const analyzeComplaint = (complaintText) => {
  const category = classifyCategory(complaintText);
  const priority = assignPriority(complaintText);
  const sentiment = detectSentiment(complaintText);
  const keywords = extractKeywords(complaintText);
  return { category, priority, sentiment, keywords };
};

module.exports = { analyzeComplaint };
