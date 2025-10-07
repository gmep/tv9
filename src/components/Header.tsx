'use client';

import Link from 'next/link';
import SearchBar from './SearchBar';
import ThemeSwitch from './ThemeSwitch';
import LocaleSelect from './LocaleSelect';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          StreamHub TV
        </Link>

        <div className="flex items-center gap-4">
          <SearchBar />
          <LocaleSelect />
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}