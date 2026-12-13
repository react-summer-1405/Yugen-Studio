import { Dialog } from "radix-ui";
import { ArrowLeft, Check, CodeXml, LoaderCircle, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getQuestions } from "../../../../core/services/quiz/quiz.service";
import { useEffect, useState } from "react";
import { getRandomItems } from "../../../../utils/getRandomItems";
import { getListViewState } from "../../../../utils/getListViewState";
import RefetchButton from "../../../../common/components/RefetchButton";
import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";

const DailyChallengeModal = ({ isOpen }) => {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const {
    data: questions,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["dailyChallenge", "questions"],
    queryFn: getQuestions,
    select: (response) => response.data,
    enabled: isOpen,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (!isOpen) {
      setCurrentQuestion(null);
      setSelectedAnswer(null);
      return;
    }

    if (!questions?.length || currentQuestion) return;

    setCurrentQuestion(getRandomItems({ list: questions, count: 1 })[0]);
  }, [questions, isOpen, currentQuestion]);

  const { showSkeleton, showError, showEmpty, showList } = getListViewState({
    isLoading,
    isError,
    isFetching,
    hasData: Boolean(questions?.length),
  });

  const isAnswered = selectedAnswer !== null;

  const isCorrect = selectedAnswer === currentQuestion?.correctAnswer;

  const handleNextQuestion = () => {
    const remainingQuestions = questions.filter(
      (question) => question.id !== currentQuestion.id,
    );

    const nextQuestion = getRandomItems({
      list: remainingQuestions.length ? remainingQuestions : questions,
      count: 1,
    })[0];

    setCurrentQuestion(nextQuestion);
    setSelectedAnswer(null);
  };

  const languages = {
    javascript: "javascript",
    react: "jsx",
    typescript: "typescript",
    html: "html",
    css: "css",
    git: "bash",
    algorithm: "javascript",
  };

  const codeLanguage = languages[currentQuestion?.category] ?? "text";

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-200! bg-black/50 backdrop-blur-xs reserve-overlay" />

      <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-210 flex flex-col gap-6 reserve-sheet w-[92vw] max-w-xl max-h-[85dvh] overflow-y-auto rounded-4xl border border-(--gray-400) bg-(--page-bg) p-5 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <CodeXml size={28} className="text-(--main-blue)" />

            <div className="flex flex-col gap-1">
              <Dialog.Title className="text-lg bold">
                چالش روزانه بحر
              </Dialog.Title>

              <Dialog.Description className="text-xs text-(--text-muted)">
                دانش برنامه‌نویسیت رو محک بزن
              </Dialog.Description>
            </div>
          </div>

          <Dialog.Close asChild>
            <button
              type="button"
              className="size-9 shrink-0 rounded-full border border-(--gray-400) flex items-center justify-center cursor-pointer text-(--text-muted) hover:bg-(--surface-secondary) transition-colors"
            >
              <X size={18} />
            </button>
          </Dialog.Close>
        </div>

        <div className="flex flex-col gap-5 border-t border-(--gray-400) pt-6">
          {showSkeleton && (
            <div className="flex items-center justify-center py-10">
              <LoaderCircle
                size={28}
                className="animate-spin text-(--main-blue)"
              />
            </div>
          )}

          {showError && <RefetchButton onClick={refetch} />}

          {showEmpty && (
            <p className="text-center text-sm text-(--text-muted)">
              سوالی برای نمایش وجود ندارد
            </p>
          )}

          {showList && currentQuestion && (
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between text-xs text-(--text-muted)">
                <span className="capitalize">{currentQuestion.category}</span>

                <span>{currentQuestion.difficulty}</span>
              </div>

              <h3 className="text-lg bold">{currentQuestion.question}</h3>

              {currentQuestion.code && (
                <Streamdown dir="ltr" mode="static" plugins={{ code }}>
                  {`\`\`\`${codeLanguage}\n${currentQuestion.code}\n\`\`\``}
                </Streamdown>
              )}

              <div className="flex flex-col gap-3">
                {currentQuestion.options.map((option, index) => {
                  const isCorrectOption =
                    isAnswered && index === currentQuestion.correctAnswer;

                  const isWrongOption =
                    isAnswered && selectedAnswer === index && !isCorrect;

                  return (
                    <button
                      key={index}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => setSelectedAnswer(index)}
                      className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-sm text-start cursor-pointer transition-colors disabled:cursor-default ${
                        isCorrectOption
                          ? "border-green-500 bg-green-500/10 text-green-500"
                          : isWrongOption
                            ? "border-red-500 bg-red-500/10 text-red-500"
                            : "border-(--gray-400) enabled:hover:border-(--main-blue)"
                      }`}
                    >
                      <span>{option}</span>

                      {isCorrectOption && <Check size={18} />}
                      {isWrongOption && <X size={18} />}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`flex flex-col gap-2 rounded-xl p-4 ${
                    isCorrect ? "bg-green-500/10" : "bg-red-500/10"
                  }`}
                >
                  <span
                    className={`text-sm bold ${
                      isCorrect ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {isCorrect ? "پاسخ درست بود" : "پاسخ اشتباه بود"}
                  </span>

                  <p className="text-xs leading-7 text-(--text-secondary)">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              <button
                type="button"
                disabled={!isAnswered}
                onClick={handleNextQuestion}
                className="flex items-center justify-center gap-3 rounded-full bg-(--main-blue) text-white p-3 text-sm cursor-pointer transition-opacity hover:opacity-85 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                سؤال بعدی
                <ArrowLeft size={17} />
              </button>
            </div>
          )}
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
};

export default DailyChallengeModal;
