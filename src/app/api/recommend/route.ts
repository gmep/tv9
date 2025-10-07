import { verify } from '@/lib/auth';
import { recommendFor } from '@/lib/recommend';
import { getDetail } from '@/services/api';

export async function GET(req: Request) {
  const u = await verify(req);
  if (!u) return Response.json({ code: 401 });
  const ids = await recommendFor(u.id);
  const list = await Promise.all(ids.map((id) => getDetail('dyttzy', id).catch(() => null)));
  return Response.json({ code: 0, data: list.filter(Boolean) });
}