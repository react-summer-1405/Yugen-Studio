import { useState } from "react";
import AIResult from "../AIResult";
import { summarizeReviews } from "../../../../core/services/ai/ai.service";
import { useQuery } from "@tanstack/react-query";

const AIReviewSummary = ({ comments = [], contentId }) => {
  const [isOpen, setIsOpen] = useState(false);

  const commentsList = comments
    .map((comment) => comment.describe?.trim())
    .filter(Boolean)
    .sort();

  const {
    data: summary,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["ai", "reviewSummary", contentId, commentsList],
    queryFn: () => summarizeReviews({ comments: commentsList }),
    enabled: isOpen && !!contentId && commentsList.length > 0,
    staleTime: Infinity,
    gcTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
  });

  return (
    <AIResult
      title="نظرات دانشجوها و اساتید"
      buttonText="تحلیل هوشمند نظرات"
      panelTitle="خلاصه نظرات کاربران"
      loadingText="در حال تحلیل نظرات کاربران..."
      result={summary}
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      isLoading={isLoading}
      isError={isError}
      onRetry={refetch}
      disabled={!contentId || !commentsList.length}
    />
  );
};

export default AIReviewSummary;
