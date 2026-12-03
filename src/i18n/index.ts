import i18n from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';
import type { Lang, Localized } from '../content/types';
import en from './en.json';
import sq from './sq.json';

const initial: Lang = localStorage.getItem('lang') === 'sq' ? 'sq' : 'en';

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
});

void i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, sq: { translation: sq satisfies typeof en } },
  lng: initial,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export function setLang(lang: Lang) {
  localStorage.setItem('lang', lang);
  void i18n.changeLanguage(lang);
}

/** UI strings via t(), content objects via l(). */
export function useLang() {
  const { t, i18n } = useTranslation();
  const lang: Lang = i18n.language === 'sq' ? 'sq' : 'en';
  return { t, lang, l: (value: Localized) => value[lang] };
}
