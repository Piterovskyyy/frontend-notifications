import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enNotifications from './locales/en/notifications.json';
import deNotifications from './locales/de/notifications.json';
import plNotifications from './locales/pl/notifications.json';
import enCommon from './locales/en/common.json';
import deCommon from './locales/de/common.json';
import plCommon from './locales/pl/common.json';

export const NOTIFICATIONS_NAMESPACE = 'notifications';
export const LANGUAGE_STORAGE_KEY = 'notifications-language';

export const supportedLanguages = ['en', 'de', 'pl'] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

function isSupportedLanguage(value: string | null): value is SupportedLanguage {
  return value !== null && (supportedLanguages as readonly string[]).includes(value);
}

function getInitialLanguage(): SupportedLanguage {
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return isSupportedLanguage(stored) ? stored : 'en';
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { notifications: enNotifications, common: enCommon },
    de: { notifications: deNotifications, common: deCommon },
    pl: { notifications: plNotifications, common: plCommon },
  },
  lng: getInitialLanguage(),
  fallbackLng: 'en',
  defaultNS: NOTIFICATIONS_NAMESPACE,
  ns: [NOTIFICATIONS_NAMESPACE, 'common'],
  interpolation: {
    escapeValue: false,
  },
  returnNull: false,
});

export default i18n;
