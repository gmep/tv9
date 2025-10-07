import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useTheme = create(
  persist<{ dark: boolean; toggle: () => void }>(
    (set, get) => ({
      dark: false,
      toggle: () => set({ dark: !get().dark }),
    }),
    { name: 'theme', skipHydration: true }
  )
);