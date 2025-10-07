import { useTheme } from '@/hooks/useTheme';
import { useEffect } from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
  const dark = useTheme((s) => s.dark);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);
  return <>{children}</>;
}