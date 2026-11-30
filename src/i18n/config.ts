// src/i18n/config.ts
export const LANGUAGES = {
  en: { label: 'EN', name: 'English', htmlLang: 'en' },
  id: { label: 'ID', name: 'Bahasa Indonesia', htmlLang: 'id' },
  ja: { label: 'JA', name: '日本語', htmlLang: 'ja' },
  zh: { label: '中文', name: '简体中文', htmlLang: 'zh-CN' },
} as const;

export type Lang = keyof typeof LANGUAGES;
export const SUPPORTED_LANGS = Object.keys(LANGUAGES) as Lang[];
export const DEFAULT_LANG: Lang = 'en';

// Tipe bantu: wajib ada 'en', bahasa lain opsional dulu
export type Localized<T> = Partial<Record<Lang, T>> & { en: T };

// Ambil teks sesuai bahasa aktif; kalau kosong, pakai 'en'
export function pickLang<T>(dict: Localized<T>, lang: Lang): T {
  return dict[lang] ?? dict.en;
}