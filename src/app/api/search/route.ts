import { NextRequest } from 'next/server';
import { searchAllSites } from '@/services/api';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const kw = searchParams.get('kw') || '';
  const page = Number(searchParams.get('page') || 1);
  if (!kw) return Response.json({ code: 1, msg: '关键词为空' });
  const list = await searchAllSites(kw, page);
  return Response.json({ code: 0, data: list });
}