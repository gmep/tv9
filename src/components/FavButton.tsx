'use client';

import { Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toggleFav, getFavs } from '@/hooks/useFav';

export default function FavButton({ vod_id }: { vod_id: number }) {
  const [liked, setLiked] = useState(false);

  // 初始化时从接口获取状态
  useEffect(() => {
    getFavs().then(favs => setLiked(favs.includes(vod_id)));
  }, [vod_id]);

  const handle = () => {
    toggleFav(vod_id);
    setLiked(prev => !prev);
  };

  return (
    <button
      onClick={handle}
      className={`px-3 py-2 rounded flex items-center gap-2 ${liked ? 'bg-red-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
    >
      <Heart className="w-4 h-4" fill={liked ? "currentColor" : "none"} />
      {liked ? '已收藏' : '收藏'}
    </button>
  );
}