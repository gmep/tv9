'use client';

import { useEffect, useState } from 'react';
import { getRecommend } from '@/hooks/useRecommend';
import VideoCard from './VideoCard';

export default function RecommendList() {
  const [list, setList] = useState<VideoItem[]>([]);
  useEffect(() => {
    getRecommend().then(setList);
  }, []);
  if (list.length === 0) return null;
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">为你推荐</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {list.map((v) => (
          <VideoCard key={v.vod_id} video={v} />
        ))}
      </div>
    </div>
  );
}