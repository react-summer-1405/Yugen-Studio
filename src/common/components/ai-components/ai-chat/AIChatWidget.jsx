import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import AIChatWindow from "./AIChatWindow";
import { motion, AnimatePresence } from "motion/react";

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 left-5 z-70">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute bottom-18 left-0 origin-bottom-left"
          >
            <AIChatWindow onClose={() => setIsOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        data-tour="ai-chat"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="size-14 rounded-full text-(--white) bg-(--main-blue) flex items-center justify-center shadow-lg cursor-pointer transition-all hover:scale-105 active:scale-95"
      >
        {isOpen ? <X size={24} /> : <Sparkles size={24} />}
      </button>
    </div>
  );
};

export default AIChatWidget;
