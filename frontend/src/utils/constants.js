export const PRIORITY_CONFIG = {
  High: { color: '#ef4444', bg: '#fef2f2', border: '#fecaca', label: '🔴 High' },
  Medium: { color: '#f59e0b', bg: '#fffbeb', border: '#fde68a', label: '🟡 Medium' },
  Low: { color: '#22c55e', bg: '#f0fdf4', border: '#bbf7d0', label: '🟢 Low' },
};

export const STATUS_CONFIG = {
  Pending: { color: '#6b7280', bg: '#f9fafb', label: 'Pending' },
  'In Progress': { color: '#3b82f6', bg: '#eff6ff', label: 'In Progress' },
  Resolved: { color: '#22c55e', bg: '#f0fdf4', label: 'Resolved' },
};

export const CATEGORY_CONFIG = {
  'Technical Issues': { icon: '💻', color: '#6366f1' },
  'Canteen/Food Issues': { icon: '🍽️', color: '#f59e0b' },
  'Infrastructure Issues': { icon: '🏗️', color: '#8b5cf6' },
  'General Complaints': { icon: '📋', color: '#6b7280' },
};

export const SENTIMENT_CONFIG = {
  Positive: { icon: '😊', color: '#22c55e' },
  Neutral: { icon: '😐', color: '#6b7280' },
  Negative: { icon: '😠', color: '#ef4444' },
};

export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });
