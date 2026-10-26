import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import faCommon from "./locales/fa/common.json";
import enCommon from "./locales/en/common.json";
import faAuth from "./locales/fa/auth.json";
import enAuth from "./locales/en/auth.json";
import faLanding from "./locales/fa/landing.json";
import enLanding from "./locales/en/landing.json";
import faCourses from "./locales/fa/courses.json";
import enCourses from "./locales/en/courses.json";
import faBlogs from "./locales/fa/blogs.json";
import enBlogs from "./locales/en/blogs.json";
import faStudent from "./locales/fa/student.json";
import enStudent from "./locales/en/student.json";

i18n.on("languageChanged", (language) => {
  document.documentElement.lang = language;

  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
});

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      fa: {
        common: faCommon,
        auth: faAuth,
        landing: faLanding,
        courses: faCourses,
        blogs: faBlogs,
        student: faStudent,
      },
      en: {
        common: enCommon,
        auth: enAuth,
        landing: enLanding,
        courses: enCourses,
        blogs: enBlogs,
        student: enStudent,
      },
    },
    fallbackLng: "fa",
    defaultNS: "common",
    interpolation: {
      escapeValue: false,
    },

    supportedLngs: ["fa", "en"],

    detection: {
      order: ["localStorage"],
      lookupLocalStorage: "siteLanguage",
      caches: ["localStorage"],
    },
  });
