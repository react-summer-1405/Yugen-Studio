import { ArrowLeft, CodeXml } from "lucide-react";
import { useState } from "react";
import DailyChallengeModal from "./DailyChallengeModal";
import { Dialog } from "radix-ui";

const DailyChallenge = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 my-16">
      <div className="flex flex-col gap-6 rounded-3xl border border-(--gray-400) bg-(--surface-secondary)/80 p-6 sm:p-10">
        <div className="flex items-center gap-2 text-sm text-(--main-blue)">
          <CodeXml size={20} />
          <span>چالش روزانه</span>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl bold">هر روز، یک قدم بهتر.</h2>

          <p className="text-sm leading-8 text-(--text-secondary)">
            دانش برنامه‌نویسیت رو محک بزن، خودت رو به چالش بکش و از اشتباهاتت
            یاد بگیر.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pt-6 border-t border-(--gray-400)">
          <div className="flex items-center flex-wrap gap-3 text-xs sm:text-sm">
            <span>موضوعات متنوع</span>
            <span className="size-1 rounded-full bg-(--gray-400)" />
            <span>سطوح مختلف</span>
          </div>

          <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="flex items-center justify-center gap-4 rounded-full bg-(--text-primary) text-(--page-bg) px-6 py-3 text-sm cursor-pointer transition-all duration-200 hover:opacity-85 active:scale-95"
              >
                شروع چالش
                <ArrowLeft size={18} />
              </button>
            </Dialog.Trigger>

            <DailyChallengeModal isOpen={isOpen} />
          </Dialog.Root>
        </div>
      </div>
    </section>
  );
};

export default DailyChallenge;
