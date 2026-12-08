import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Dialog } from "radix-ui";
import AILearningRoadmapModal from "./AILearningRoadmapModal";

const AILearningRoadmap = ({ courses = [] }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          disabled={!courses.length}
          className="flex items-center justify-center gap-2 h-12 px-5 shrink-0 rounded-full border border-(--main-blue) bg-(--main-blue)/5 text-(--main-blue) text-sm font-medium whitespace-nowrap cursor-pointer transition-all duration-200 hover:bg-(--main-blue)/10 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Sparkles size={18} />
          نقشه راه هوشمند
        </button>
      </Dialog.Trigger>

      <AILearningRoadmapModal courses={courses} isOpen={isOpen} />
    </Dialog.Root>
  );
};

export default AILearningRoadmap;
