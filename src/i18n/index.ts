import type { Locale } from './config';
import { activeLocales } from './config';
import en from './en.json';
import fa from './fa.json';

const catalogs: Record<string, typeof en> = {
  en,
  fa,
};

export type Messages = typeof en;

export function getMessages(locale: Locale): Messages {
  if (activeLocales.includes(locale) && catalogs[locale]) {
    return catalogs[locale];
  }
  return en;
}

export function tReplace(template: string, vars: Record<string, string | number>): string {
  return Object.entries(vars).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, String(value)),
    template,
  );
}
