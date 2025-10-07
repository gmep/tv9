import { redis } from './redis';
const TTL = Number(process.env.CACHE_TTL || 7200);
export async function getCache<T>(key: string): Promise<T | null> {
  try {
    const d = await redis.get(key);
    return d ? JSON.parse(d) : null;
  } catch {
    return null;
  }
}
export async function setCache<T>(key: string, data: T): Promise<void> {
  try {
    await redis.set(key, JSON.stringify(data), 'EX', TTL);
  } catch {}
}