import { VideoItem } from '@/types';

export async function getRecommend(): Promise<VideoItem[]> {
  const res = await fetch('/api/recommend');
  const json = await res.json();
  return json.code === 0 ? json.data : [];
}