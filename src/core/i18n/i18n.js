import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import faCommon from "./locales/fa/common.json";
import enCommon from "./locales/en/common.json";

i18n.use(initReactI18next).init({
  resources: {
    fa: {
      common: faCommon,
    },
    en: {
      common: enCommon,
    },
  },
  lng: "fa",
  fallbackLng: "fa",
  defaultNS: "common",
  interpolation: {
    escapeValue: false,
  },
});
