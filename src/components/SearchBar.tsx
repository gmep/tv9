'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const [kw, setKw] = useState('');
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!kw.trim()) return;
    window.location.href = `/search?kw=${encodeURIComponent(kw)}`;
  };
  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          value={kw}
          onChange={(v) => setKw(v.target.value)}
          placeholder="搜索影片..."
          className="pl-9 pr-3 py-2 rounded-lg border dark:bg-gray-800 dark:border-gray-600"
        />
      </div>
      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">搜索</button>
    </form>
  );
}