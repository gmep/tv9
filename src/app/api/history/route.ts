import { verify } from '@/lib/auth';
import { NextRequest } from 'next/server';

// 获取播放记录（云端）
export async function GET(req: NextRequest) {
  const u = await verify(req);
  if (!u) return Response.json({ code: 401 });
  const redis = await import('@/lib/redis').then(m => m.redis);
  const key = `history:${u.id}`;
  const list = await redis.lrange(key, 0, 199);
  return Response.json({ code: 0, data: list.map((i) => JSON.parse(i)) });
}

// 上传单条记录
export async function POST(req: NextRequest) {
  const u = await verify(req);
  if (!u) return Response.json({ code: 401 });
  const body = await req.json();
  const redis = await import('@/lib/redis').then(m => m.redis);
  const key = `history:${u.id}`;
  await redis.lpush(key, JSON.stringify({ ...body, t: Date.now() }));
  await redis.ltrim(key, 0, 199);
  return Response.json({ code: 0 });
}