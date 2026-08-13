import { create } from 'zustand';

type Language = 'EN' | 'TE';

interface LanguageState {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  lang: 'EN',
  setLang: (lang) => set({ lang }),
  toggleLang: () => set((state) => ({ lang: state.lang === 'EN' ? 'TE' : 'EN' })),
}));

// Helper to get translated string
export const t = (lang: Language, en: string, te: string) => lang === 'EN' ? en : te;
