import Link from 'next/link';
import { VideoItem } from '@/types';

interface Props {
  video: VideoItem;
}

export default function VideoCard({ video }: Props) {
  return (
    <Link href={`/detail/${video.vod_id}?site=${(video as any).siteKey || 'dyttzy'}`}>
      <div className="bg-white rounded-xl shadow hover:shadow-lg transition dark:bg-gray-800">
        <div className="aspect-[3/4] relative overflow-hidden rounded-t-xl">
          <img
            src={video.vod_pic || '/placeholder.jpg'}
            alt={video.vod_name}
            className="w-full h-full object-cover"
            onError={(e) => (e.currentTarget.src = '/placeholder.jpg')}
          />
          {video.vod_remarks && (
            <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
              {video.vod_remarks}
            </span>
          )}
        </div>
        <div className="p-3">
          <h3 className="font-semibold text-gray-800 dark:text-white line-clamp-2">{video.vod_name}</h3>
          {video.vod_year && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{video.vod_year}</p>}
        </div>
      </div>
    </Link>
  );
}