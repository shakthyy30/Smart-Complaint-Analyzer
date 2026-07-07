import React from 'react';
import { PRIORITY_CONFIG, STATUS_CONFIG, CATEGORY_CONFIG, SENTIMENT_CONFIG } from '../utils/constants';

export const PriorityBadge = ({ priority }) => {
  const cfg = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.Medium;
  return (
    <span style={{
      background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`,
      padding: '2px 10px', borderRadius: '999px', fontSize: '12px', fontWeight: '600',
      whiteSpace: 'nowrap',
    }}>
      {cfg.label}
    </span>
  );
};

export const StatusBadge = ({ status }) => {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.Pending;
  return (
    <span style={{
      background: cfg.bg, color: cfg.color,
      padding: '2px 10px', borderRadius: '999px', fontSize: '12px', fontWeight: '500',
      border: `1px solid ${cfg.color}30`,
    }}>
      {cfg.label}
    </span>
  );
};

export const CategoryBadge = ({ category }) => {
  const cfg = CATEGORY_CONFIG[category] || CATEGORY_CONFIG['General Complaints'];
  return (
    <span style={{
      background: `${cfg.color}15`, color: cfg.color,
      padding: '2px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: '500',
    }}>
      {cfg.icon} {category}
    </span>
  );
};

export const SentimentBadge = ({ sentiment }) => {
  const cfg = SENTIMENT_CONFIG[sentiment] || SENTIMENT_CONFIG.Neutral;
  return (
    <span style={{ fontSize: '16px' }} title={sentiment}>
      {cfg.icon}
    </span>
  );
};
