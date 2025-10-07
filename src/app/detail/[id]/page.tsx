'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useParams } from 'next/navigation';
import VideoPlayer from '@/components/VideoPlayer';
import FavButton from '@/components/FavButton';
import { getDetail } from '@/services/api';
import { VideoItem } from '@/types';

export default function DetailPage() {
  const { id } = useParams();
  const sp = useSearchParams();
  const site = sp.get('site') || 'dyttzy';
  const [v, setV] = useState<VideoItem | null>(null);

  useEffect(() => {
    getDetail(site, Number(id)).then(setV);
  }, [site, id]);

  if (!v) return <p className="text-center py-10">加载中...</p>;

  const urls = v.vod_play_url?.split('#') || [];
  const [idx, setIdx] = useState(0);
  const cur = urls[idx]?.split('$')[1] || '';

  return (
    <div className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <VideoPlayer url={cur} poster={v.vod_pic} video={v} />
        <h1 className="text-2xl font-bold">{v.vod_name}</h1>
        <p className="text-gray-600 dark:text-gray-300">{v.vod_content}</p>
      </div>

      <aside className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">选集</h2>
            <FavButton vod_id={v.vod_id} />
          </div>
          <div className="max-h-96 overflow-auto grid grid-cols-3 gap-2">
            {urls.map((u, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`px-3 py-2 rounded border text-sm ${
                  i === idx ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {u.split('$')[0] || `第${i + 1}集`}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow text-sm space-y-2">
          {v.vod_year && <p><span className="font-medium">年份：</span>{v.vod_year}</p>}
          {v.vod_area && <p><span className="font-medium">地区：</span>{v.vod_area}</p>}
          {v.vod_actor && <p><span className="font-medium">主演：</span>{v.vod_actor}</p>}
          {v.vod_director && <p><span className="font-medium">导演：</span>{v.vod_director}</p>}
        </div>
      </aside>
    </div>
  );
}