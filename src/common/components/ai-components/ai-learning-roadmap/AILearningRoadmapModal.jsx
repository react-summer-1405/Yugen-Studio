import { Dialog } from "radix-ui";
import { Sparkles, Route, X, LoaderCircle, RefreshCw } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { generateLearningRoadmap } from "@/core/services/ai/ai.service";
import { getListViewState } from "@/utils/getListViewState";
import RefetchButton from "../../RefetchButton";
import { setCardImageUrl } from "@/utils/setCardImageUrl";
// import { generateLearningRoadmap } from "../../../core/services/ai/ai.service";
// import { setCardImageUrl } from "../../../utils/setCardImageUrl";
// import { getListViewState } from "../../../utils/getListViewState";
// import RefetchButton from "../RefetchButton";

const AILearningRoadmapModal = ({ courses, isOpen }) => {
  const courseTitles = courses.map((course) => course.courseTitle);

  const {
    data: roadmapData,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["ai", "learningRoadmap", courseTitles],
    queryFn: () => generateLearningRoadmap({ courses }),
    enabled: isOpen && courses.length > 0,
    staleTime: Infinity,
    gcTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
  });

  const roadmap = roadmapData?.roadmap ?? [];
  const recommendation = roadmapData?.recommendation;

  const hasData = roadmap.length > 0;

  const { showSkeleton, showError, showEmpty, showList, showFetching } =
    getListViewState({
      isLoading,
      isError,
      isFetching,
      hasData,
    });

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs reserve-overlay" />

      <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col gap-6 reserve-sheet w-[92vw] max-w-2xl max-h-[85dvh] overflow-y-auto rounded-4xl border border-(--gray-400) bg-(--page-bg) p-5 sm:p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-(--main-blue)/10 text-(--main-blue)">
              <Sparkles size={24} />
            </div>

            <div className="flex flex-col gap-1">
              <Dialog.Title className="text-lg bold">
                نقشه راه آموزشی شما
              </Dialog.Title>

              <Dialog.Description className="text-xs text-(--text-muted)">
                مسیر پیشنهادی یادگیری بر اساس دوره‌های شما
              </Dialog.Description>
            </div>
          </div>

          <Dialog.Close asChild>
            <button
              type="button"
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-(--gray-400) text-(--text-muted) cursor-pointer transition-colors hover:bg-(--surface-secondary)"
            >
              <X size={18} />
            </button>
          </Dialog.Close>
        </div>

        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Route size={21} className="text-(--main-blue)" />
            <h3 className="bold">ترتیب پیشنهادی یادگیری</h3>
          </div>

          {showSkeleton && (
            <div className="flex flex-col items-center justify-center gap-3 py-12">
              <LoaderCircle
                size={30}
                className="animate-spin text-(--main-blue)"
              />
              <p className="text-sm text-(--text-muted)">
                در حال تحلیل مسیر آموزشی شما...
              </p>
            </div>
          )}

          {showError && <RefetchButton onClick={refetch} />}

          {showEmpty && (
            <p className="text-sm text-(--text-muted) text-center py-8">
              نقشه راه آموزشی در دسترس نیست
            </p>
          )}

          {showList && (
            <div className="flex flex-col gap-3">
              {roadmap.map((step, index) => {
                const course = courses[step.courseIndex];

                if (!course) return null;

                return (
                  <div key={index} className="flex items-center gap-3">
                    <div className="size-8 shrink-0 rounded-full bg-(--main-blue) text-white text-sm flex items-center justify-center">
                      {index + 1}
                    </div>

                    <div className="flex flex-1 min-w-0 items-center gap-3 rounded-2xl border border-(--gray-400) p-3">
                      <img
                        src={setCardImageUrl(course.tumbImageAddress)}
                        alt={course.courseTitle}
                        className="size-12 shrink-0 rounded-xl object-cover"
                      />

                      <div className="flex flex-col gap-1 min-w-0">
                        <h4 className="text-sm bold">{course.courseTitle}</h4>
                        <p className="text-xs leading-6 text-(--text-muted)">
                          {step.reason}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {showList && recommendation && (
          <section className="flex flex-col gap-3 rounded-2xl border border-(--main-blue)/30 bg-(--main-blue)/5 p-4">
            <div className="flex items-center gap-2 text-(--main-blue)">
              <Sparkles size={20} />
              <h3 className="bold">پیشنهاد هوش مصنوعی</h3>
            </div>

            <p className="text-sm leading-7 text-(--text-secondary)">
              {recommendation}
            </p>
          </section>
        )}

        {showList && (
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="flex items-center justify-center gap-2 self-end rounded-full border border-(--main-blue) text-(--main-blue) px-4 py-2 text-sm cursor-pointer transition-all hover:bg-(--main-blue)/10 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw
              size={16}
              className={showFetching ? "animate-spin" : ""}
            />
            {showFetching ? "در حال تحلیل مجدد..." : "دریافت دوباره"}
          </button>
        )}
      </Dialog.Content>
    </Dialog.Portal>
  );
};

export default AILearningRoadmapModal;
