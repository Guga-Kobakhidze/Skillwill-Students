import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import { LOCALSTORAGE_KEYS } from "./config";
import en from "./locale/en.json";
import ka from "./locale/ka.json";

const supportedLngs = ["en", "ka"];
const fallbackLng = "en";

const resources = {
  en: { translation: en },
  ka: { translation: ka },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs,
    fallbackLng,
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ["localStorage"],
      caches: ["localStorage"],
      lookupLocalStorage: LOCALSTORAGE_KEYS.LANGUAGE,
    },
  });
