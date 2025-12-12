import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { storage, STORAGE_KEYS } from '../utils/storage';
import en from './locales/en.json';
import ru from './locales/ru.json';
import kz from './locales/kz.json';

const savedLanguage = storage.get<string>(STORAGE_KEYS.LANGUAGE) || 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ru: { translation: ru },
      kz: { translation: kz }
    },
    lng: savedLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

i18n.on('languageChanged', (lng) => {
  storage.set(STORAGE_KEYS.LANGUAGE, lng);
});

export default i18n;
