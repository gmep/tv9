'use client';

import { useEffect, useRef } from 'react';
import Danmaku from '@danmaku/danmaku';

interface Props {
  vid: string;
}

export default function DanmakuLayer({ vid }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const dm = new Danmaku({
      container: ref.current,
      engine: 'canvas',
      api: { id: vid },
    });
    return () => dm.destroy();
  }, [vid]);

  return <div ref={ref} className="absolute inset-0 pointer-events-none" />;
}