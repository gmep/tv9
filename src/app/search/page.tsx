'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { searchAllSites } from '@/services/api';
import VideoCard from '@/components/VideoCard';
import { VideoItem } from '@/types';

export default function SearchPage() {
  const sp = useSearchParams();
  const kw = sp.get('kw') || '';
  const [list, setList] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!kw) return;
    setLoading(true);
    searchAllSites(kw).then((res) => {
      setList(res);
      setLoading(false);
    });
  }, [kw]);

  if (loading) return <p className="text-center py-10">加载中...</p>;

  return (
    <div className="container mx-auto px-4 py-8">
      <p className="mb-4 text-gray-600">“{kw}” 的搜索结果：{list.length} 条</p>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {list.map((v) => (
          <VideoCard key={`${v.vod_id}-${(v as any).siteKey}`} video={v} />
        ))}
      </div>
    </div>
  );
}