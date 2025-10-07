'use client';

import { useEffect, useRef } from 'react';
import Artplayer from 'artplayer';
import Hls from 'hls.js';
import DanmakuLayer from './DanmakuLayer';
import { AD_KEYWORDS } from '@/lib/constants';

interface Props {
  url: string;
  poster?: string;
  subtitle?: string;
  video: VideoItem;
}

function filterAd(url: string): string {
  return AD_KEYWORDS.some((k) => url.includes(k)) ? '' : url;
}

export default function VideoPlayer({ url, poster, subtitle, video }: Props) {
  const artRef = useRef<HTMLDivElement>(null);
  const artInst = useRef<Artplayer | null>(null);

  useEffect(() => {
    if (!artRef.current) return;
    const realUrl = filterAd(url);
    if (!realUrl) return;

    const art = new Artplayer({
      container: artRef.current,
      url: realUrl,
      poster,
      autoSize: true,
      fullscreen: true,
      fullscreenWeb: true,
      pip: true,
      playbackRate: true,
      aspectRatio: true,
      setting: true,
      hotkey: true,
      theme: '#3b82f6',
      lang: 'zh-cn',
      moreVideoAttr: { crossOrigin: 'anonymous' },
      subtitle: subtitle
        ? { url: subtitle, type: 'vtt', encoding: 'utf-8' }
        : undefined,
      plugins: [],
    });

    // Hls 支持
    if (realUrl.endsWith('.m3u8')) {
      art.on('ready', () => {
        if (Hls.isSupported()) {
          const hls = new Hls();
          hls.loadSource(realUrl);
          hls.attachMedia(art.video);
        }
      });
    }

    artInst.current = art;
    return () => art.destroy();
  }, [url, poster, subtitle]);

  return (
    <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden">
      <div ref={artRef} className="w-full h-full" />
      <DanmakuLayer vid={video.vod_id.toString()} />
    </div>
  );
}