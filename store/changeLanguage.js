import { create } from "zustand";

import en from "@/public/locales/english.json"
import ru from "@/public/locales/russian.json"
import am from "@/public/locales/armenian.json"

export const useLanguageStore = create((set, get) => ({
  language: "am",
  translations: { en, ru, am },

  setLanguage: (lang) => set({ language: lang }),

  t: (key) => {
    const { language, translations } = get()
    return translations[language][key] || key
  },
}))