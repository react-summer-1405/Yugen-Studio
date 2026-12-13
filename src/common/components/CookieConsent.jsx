import { useState } from "react";
import Cookies from "js-cookie";
import { Cookie } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useTranslation } from "react-i18next";

const CookieConsent = () => {
  const { t } = useTranslation("common");

  const [isOpen, setIsOpen] = useState(() => !Cookies.get("cookieConsent"));

  const handleConsent = (consent) => {
    Cookies.set("cookieConsent", consent, {
      expires: 180,
      sameSite: "lax",
      secure: window.location.protocol === "https:",
    });

    if (consent === "essential") {
      Cookies.remove("mainTourSeen", {
        sameSite: "lax",
        secure: window.location.protocol === "https:",
        path: "/",
      });

      Cookies.remove("studentTourSeen", {
        sameSite: "lax",
        secure: window.location.protocol === "https:",
        path: "/",
      });
    }

    window.dispatchEvent(new Event("cookie-consent-updated"));

    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-3 z-80">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="banner"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-[calc(100vw-40px)] max-w-100 p-5 rounded-3xl border border-(--student-border) bg-(--page-bg) shadow-xl flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="size-12 shrink-0 rounded-2xl bg-(--main-blue)/10 text-(--main-blue) flex items-center justify-center">
                <Cookie className="size-6" />
              </div>

              <h3 className="text-lg bold">{t("cookies.title")}</h3>
            </div>

            <p className="text-sm leading-7 text-(--text-secondary) -mt-1">
              {t("cookies.description")}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleConsent("essential")}
                className="flex-1 py-2.5 px-3 rounded-full border border-(--student-border) text-sm bold cursor-pointer transition-all hover:bg-(--main-blue)/5 hover:border-(--main-blue)/50 active:scale-95"
              >
                {t("cookies.essential")}
              </button>

              <button
                type="button"
                onClick={() => handleConsent("all")}
                className="flex-1 py-2.5 px-3 rounded-full border border-(--student-border) text-sm bold cursor-pointer transition-all hover:bg-(--main-blue)/5 hover:border-(--main-blue)/50 active:scale-95"
              >
                {t("cookies.acceptAll")}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="settings"
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setIsOpen(true)}
            title={t("cookies.title")}
            className="size-10 rounded-full bg-(--page-bg) border border-(--student-border) flex items-center justify-center shadow-lg cursor-pointer transition-colors hover:bg-(--filter-inputs)"
          >
            <Cookie className="size-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CookieConsent;
