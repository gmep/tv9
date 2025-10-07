import { verify } from '@/lib/auth';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  const u = await verify(req);
  if (!u) return Response.json({ code: 401 });
  const redis = await import('@/lib/redis').then(m => m.redis);
  const data = await redis.smembers(`fav:${u.id}`);
  return Response.json({ code: 0, data: data.map(Number) });
}

export async function POST(req: NextRequest) {
  const u = await verify(req);
  if (!u) return Response.json({ code: 401 });
  const { vod_id } = await req.json();
  const redis = await import('@/lib/redis').then(m => m.redis);
  const key = `fav:${u.id}`;
  const exists = await redis.sismember(key, vod_id);
  if (exists) {
    await redis.srem(key, vod_id);
    await redis.srem(`item:${vod_id}`, u.id);
  } else {
    await redis.sadd(key, vod_id);
    await redis.sadd(`item:${vod_id}`, u.id);
  }
  return Response.json({ code: 0 });
}