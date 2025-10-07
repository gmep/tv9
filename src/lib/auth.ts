import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || '';

export async function verify(req: Request) {
  const hdr = req.headers.get('authorization');
  if (!hdr) return null;
  try {
    return jwt.verify(hdr.replace('Bearer ', ''), SECRET) as { id: string };
  } catch {
    return null;
  }
}