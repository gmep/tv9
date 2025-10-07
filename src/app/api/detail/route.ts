import { NextRequest } from 'next/server';
import { getDetail } from '@/services/api';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const site = searchParams.get('site') || 'dyttzy';
  const id = Number(searchParams.get('id') || 0);
  if (!id) return Response.json({ code: 1, msg: 'ID 缺失' });
  const data = await getDetail(site, id);
  return Response.json({ code: 0, data });
}