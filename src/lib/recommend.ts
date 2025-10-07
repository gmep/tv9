import { redis } from './redis';

export async function recommendFor(uid: string): Promise<number[]> {
  const others = await redis.smembers(`fav:${uid}`);
  const scores: Record<string, number> = {};
  for (const o of others) {
    const simUsers = await redis.smembers(`item:${o}`);
    for (const u of simUsers) {
      if (u === uid) continue;
      const ufavs = await redis.smembers(`fav:${u}`);
      ufavs.forEach((i) => {
        if (!others.includes(i)) scores[i] = (scores[i] || 0) + 1;
      });
    }
  }
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([id]) => Number(id));
}