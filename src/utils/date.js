export const today = () => new Date().toISOString().split("T")[0];

export const addDays = (dateStr, days) => {
  const date = new Date(dateStr);
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
};

export const diffDays = (a, b) => {
  const da = new Date(a);
  const db = new Date(b);
  return Math.floor((db - da) / 86400000);
};

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
