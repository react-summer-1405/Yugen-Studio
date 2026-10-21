import { useState } from "react";
import { getCourseComments } from "../../../core/services/comments/comments.service";
import AddCommentBtn from "./components/AddCommentBtn";
import CommentCard from "./components/CommentCard";
import NoCommentsFoundCard from "./components/NoCommentsFoundCard";
import CommentsModal from "./components/comments-modal/CommentsModal";
import { useQuery } from "@tanstack/react-query";
import { CommentsContext } from "./context/CommentsContext";
import CommentCardSkeleton from "./components/CommentCardSkeleton";

const CommentsSection = ({ courseTitle, CourseId }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNewCommentFormOpen, setIsNewCommentFormOpen] = useState(false);

  const {
    data: courseComments,
    isPending: isCommentsPending,
    isError: isCommentsError,
    refetch,
  } = useQuery({
    queryKey: ["courseComments", CourseId],
    queryFn: () => getCourseComments({ CourseId }),
    enabled: !!CourseId,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  console.log(courseComments);

  return (
    <section dir="rtl" className="flex flex-col gap-6 mt-10">
      <h2 className="text-lg font-bold text-(--text-secondary)">
        نظرات دانشجوها و اساتید
      </h2>
      <CommentsContext.Provider
        value={{
          isModalOpen,
          setIsModalOpen,
          isNewCommentFormOpen,
          setIsNewCommentFormOpen,
          courseComments,
          courseTitle,
          CourseId,
        }}
      >
        <>
          <div className="flex flex-col lg:flex-row gap-4">
            <AddCommentBtn />
            <div className="flex flex-col md:flex-row items-center gap-5">
              {isCommentsPending ? (
                [...Array(4)].map((_, index) => (
                  <CommentCardSkeleton
                    key={index}
                    addClass={index === 3 && "hidden 2xl:flex"}
                  />
                ))
              ) : !isCommentsError ? (
                courseComments.length > 0 ? (
                  courseComments.map(
                    (comment, index) =>
                      index < 4 && (
                        <CommentCard
                          key={comment.id}
                          comment={comment}
                          addClass={index === 3 && "hidden 2xl:flex"}
                        />
                      ),
                  )
                ) : (
                  <NoCommentsFoundCard />
                )
              ) : null}
            </div>
          </div>
          {isCommentsPending ? (
            <div className="mx-auto h-10 w-32 animate-pulse rounded-full bg-(--skeleton-bg)" />
          ) : isCommentsError ? (
            <button
              type="button"
              onClick={() => refetch()}
              className="mx-auto text-(--main-red) cursor-pointer"
            >
              خطا در دریافت نظرات - تلاش مجدد
            </button>
          ) : (
            courseComments.length > 0 && <CommentsModal />
          )}
        </>
      </CommentsContext.Provider>
    </section>
  );
};

export default CommentsSection;
