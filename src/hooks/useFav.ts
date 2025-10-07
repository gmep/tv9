import { useState, useEffect } from 'react';

export async function getFavs(): Promise<number[]> {
  const res = await fetch('/api/fav');
  const data = await res.json();
  return data.code === 0 ? data.data : [];
}

export async function toggleFav(vod_id: number) {
  await fetch('/api/fav', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ vod_id }),
  });
}