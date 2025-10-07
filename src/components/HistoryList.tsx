'use client';

import { getHistories } from '@/hooks/useHistory';
import VideoCard from './VideoCard';

export default function HistoryList() {
  const list = getHistories();
  if (list.length === 0) return <p className="text-gray-500">暂无记录</p>;
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {list.map((v) => (
        <VideoCard key={v.vod_id} video={v} />
      ))}
    </div>
  );
}