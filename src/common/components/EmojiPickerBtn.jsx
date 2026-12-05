import { lazy, Suspense } from "react";
import { Popover } from "radix-ui";
import { Smile } from "lucide-react";
import FetchLoading from "./FetchLoading";

const EmojiPicker = lazy(() => import("emoji-picker-react"));

const EmojiPickerAction = ({ onEmojiSelect, className }) => {
  const isDark = localStorage.getItem("theme") === "dark";

  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button type="button" className={className}>
          <Smile className="size-5" />
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          side="top"
          sideOffset={10}
          className="z-9999 outline-none"
        >
          <Suspense
            fallback={
              <div className="w-75 h-87.5 flex items-center justify-center rounded-xl border border-(--student-border) bg-(--page-bg)">
                <FetchLoading />
              </div>
            }
          >
            <EmojiPicker
              theme={isDark ? "dark" : "light"}
              emojiStyle="apple" // or native?
              onEmojiClick={({ emoji }) => onEmojiSelect(emoji)}
              width={300}
              height={350}
              autoFocusSearch={false}
              previewConfig={{ showPreview: false }}
            />
          </Suspense>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default EmojiPickerAction;
