export const locales = ['en', 'fa', 'ar', 'de', 'fr', 'it', 'es'] as const;
export type Locale = (typeof locales)[number];

/** Locales with full marketing copy (shown in language switcher). */
export const activeLocales: Locale[] = ['en', 'fa'];

/** Locales that use RTL layout. */
export const rtlLocales: Locale[] = ['fa', 'ar'];

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  fa: 'فارسی',
  ar: 'العربية',
  de: 'Deutsch',
  fr: 'Français',
  it: 'Italiano',
  es: 'Español',
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function isRtl(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}
