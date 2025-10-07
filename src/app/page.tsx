'use client';

import { useEffect, useState } from 'react';
import RecommendList from '@/components/RecommendList';
import HistoryList from '@/components/HistoryList';
import { useTranslation } from 'next-i18next';

export default function HomePage() {
  const { t } = useTranslation('common');
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="container mx-auto px-4 py-8 space-y-10">
      <section>
        <h2 className="text-xl font-bold mb-4">{t('history')}</h2>
        <HistoryList />
      </section>

      <section>
        <RecommendList />
      </section>
    </div>
  );
}