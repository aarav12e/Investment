export const formatCurrency = (value, currency = '₹') => {
  if (value === undefined || value === null) return '—';
  return `${currency}${Number(value).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const formatNumber = (value) => {
  if (value === undefined || value === null) return '—';
  return Number(value).toLocaleString('en-IN');
};

export const formatLargeNumber = (value) => {
  if (value >= 100000) return `${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toString();
};

export const formatPercent = (value) => {
  if (value === undefined || value === null) return '—';
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
};

export const getChangeClass = (value) => {
  if (value > 0) return 'text-gain';
  if (value < 0) return 'text-loss';
  return '';
};

export const getHeatmapColor = (change) => {
  if (change > 3) return 'rgba(63, 185, 80, 0.85)';
  if (change > 2) return 'rgba(63, 185, 80, 0.65)';
  if (change > 1) return 'rgba(63, 185, 80, 0.45)';
  if (change > 0) return 'rgba(63, 185, 80, 0.25)';
  if (change > -1) return 'rgba(248, 81, 73, 0.25)';
  if (change > -2) return 'rgba(248, 81, 73, 0.45)';
  if (change > -3) return 'rgba(248, 81, 73, 0.65)';
  return 'rgba(248, 81, 73, 0.85)';
};
