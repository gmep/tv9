const STORAGE_KEY = 'streamhub:history';

export type HistoryItem = VideoItem & { t: number };

export function addHistory(v: VideoItem) {
  const list = getHistories();
  const filtered = list.filter((i) => i.vod_id !== v.vod_id);
  filtered.unshift({ ...v, t: Date.now() });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered.slice(0, 200)));
}

export function getHistories(): HistoryItem[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}
export function getHistories(): HistoryItem[] {
  if (typeof window === 'undefined') return []; // ← 补上这行
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}