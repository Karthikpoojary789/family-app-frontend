export function formatDate(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function daysUntil(date) {
  if (!date) return null;
  const target = new Date(date).setHours(0, 0, 0, 0);
  const today = new Date().setHours(0, 0, 0, 0);
  if (Number.isNaN(target)) return null;
  const diffMs = target - today;
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

