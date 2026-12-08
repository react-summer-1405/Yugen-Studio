import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getMyHomeworks } from "@/core/services/homework/homework.service";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Search, ChevronDown, Check } from "lucide-react";
import HomeworkCard from "./components/HomeworkCard";
import HomeworkUploadDropzone from "./components/HomeworkUploadDropzone";
import HomeworkCardSkeleton from "./components/HomeworkCardSkeleton";
import RefetchButton from "@/common/components/RefetchButton";
import { Select } from "radix-ui";

const StudentHomeworkPage = () => {
  const { t, i18n } = useTranslation("student");
  const { token, userId } = useSelector((state) => state.auth);

  const [selectedHomework, setSelectedHomework] = useState(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("");

  const {
    data: homeworks = [],
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["user", "homeworks", userId],
    queryFn: getMyHomeworks,
    select: (response) => response.data,
    enabled: !!token && !!userId,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const groups = [...new Set(homeworks.map((hw) => hw.groupName))];
  const searchValue = search.trim().toLowerCase();

  const filteredHomeworks = homeworks
    .filter(
      (hw) =>
        (!selectedGroup || hw.groupName === selectedGroup) &&
        `${hw.hwTitle} ${hw.hwDescribe} ${hw.groupName}`
          .toLowerCase()
          .includes(searchValue),
    )
    .sort((a, b) => new Date(b.homeWorkDate) - new Date(a.homeWorkDate));

  const handleUpload = (homework) => {
    setSelectedHomework(homework);
    setIsUploadOpen(true);
  };

  if (isError) return <RefetchButton onClick={refetch} />;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl bold">{t("homework.title")}</h2>

        {!isPending && (
          <span className="text-sm text-(--text-secondary)">
            {t("homework.count", {
              count: filteredHomeworks.length,
            })}
          </span>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1 flex items-center gap-3 px-5 py-3 rounded-full bg-(--filter-inputs)">
          <Search className="size-5 shrink-0 text-(--text-secondary)" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("homework.search")}
            className="w-full min-w-0 outline-none bg-transparent"
          />
        </div>

        <Select.Root
          dir={i18n.dir()}
          value={selectedGroup || "all"}
          onValueChange={(value) =>
            setSelectedGroup(value === "all" ? "" : value)
          }
        >
          <Select.Trigger className="group flex items-center justify-between md:justify-start gap-2 px-5 py-3 rounded-full bg-(--filter-inputs) outline-none cursor-pointer transition-colors hover:bg-(--gray-400)/20">
            <Select.Value />
            <Select.Icon asChild>
              <ChevronDown className="size-4 shrink-0 text-(--text-secondary) transition-transform duration-200 group-data-[state=open]:rotate-180" />
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content
              position="popper"
              sideOffset={8}
              align="start"
              className="z-200 min-w-(--radix-select-trigger-width) rounded-2xl bg-(--page-bg) border border-(--student-border) shadow-xl p-1.5"
            >
              <Select.Viewport>
                <Select.Item
                  value="all"
                  className="flex items-center justify-between gap-4 px-3 py-2.5 rounded-xl text-sm outline-none cursor-pointer data-highlighted:bg-(--gray-400)/20 data-[state=checked]:text-(--main-blue)"
                >
                  <Select.ItemText>{t("homework.allGroups")}</Select.ItemText>
                  <Select.ItemIndicator>
                    <Check className="size-4" />
                  </Select.ItemIndicator>
                </Select.Item>
                {groups.map((group) => (
                  <Select.Item
                    key={group}
                    value={group}
                    className="flex items-center justify-between gap-4 px-3 py-2.5 rounded-xl text-sm outline-none cursor-pointer data-highlighted:bg-(--gray-400)/20 data-[state=checked]:text-(--main-blue)"
                  >
                    <Select.ItemText>{group}</Select.ItemText>
                    <Select.ItemIndicator>
                      <Check className="size-4" />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
        {isPending
          ? Array.from({ length: 6 }).map((_, index) => (
              <HomeworkCardSkeleton key={index} />
            ))
          : filteredHomeworks.map((homework) => (
              <HomeworkCard
                key={homework.homeWorkId}
                homework={homework}
                onUpload={handleUpload}
              />
            ))}
      </div>

      {!isPending && !filteredHomeworks.length && (
        <p className="py-10 text-center text-(--text-secondary)">
          {t("homework.empty")}
        </p>
      )}

      <HomeworkUploadDropzone
        key={userId}
        homework={selectedHomework}
        open={isUploadOpen}
        onOpenChange={setIsUploadOpen}
      />
    </div>
  );
};

export default StudentHomeworkPage;
