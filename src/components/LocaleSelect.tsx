'use client';

import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

export default function LocaleSelect() {
  const router = useRouter();
  const { i18n } = useTranslation();

  const change = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const locale = e.target.value;
    i18n.changeLanguage(locale);
    // 处理路由跳转（保留当前路径，替换语言前缀）
    const path = window.location.pathname;
    const newPath = path.startsWith('/en') 
      ? path.replace('/en', `/${locale}`)
      : path.startsWith('/zh')
        ? path.replace('/zh', `/${locale}`)
        : `/${locale}${path}`;
    router.push(newPath);
  };

  return (
    <select
      value={i18n.language}
      onChange={change}
      className="p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-600"
    >
      <option value="zh">中文</option>
      <option value="en">English</option>
    </select>
  );
}