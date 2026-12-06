import { useState } from "react";
import {
  Check,
  UploadCloud,
  X,
  Crop,
  Paintbrush,
  ChevronDown,
} from "lucide-react";
import { DropdownMenu } from "radix-ui";
import EditorOptionsDialog from "./EditorOptionsDialog";

const PictureDropzone = ({
  selectedImage = null,
  isDragActive = false,
  isAddPending = false,
  getRootProps,
  getInputProps,
  addProfilePic,
  onCancel,
  onImageApply,
}) => {
  const [showEditor, setShowEditor] = useState(false);
  const [editorType, setEditorType] = useState("crop");

  const handleOpenEditor = (type) => {
    setEditorType(type);
    setShowEditor(true);
  };

  const handleEditorApply = (blob) => {
    onImageApply(blob);
    setShowEditor(false);
  };

  return (
    <>
      {!selectedImage ? (
        <div
          {...getRootProps()}
          className={`w-full rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3 p-6 cursor-pointer transition-all duration-200 ${
            isDragActive
              ? "border-(--main-blue) bg-(--main-blue)/10"
              : "border-(--student-border) hover:bg-(--main-blue)/5"
          }`}
        >
          <input {...getInputProps()} />

          <div className="size-14 rounded-xl bg-(--main-blue)/10 text-(--main-blue) flex items-center justify-center">
            <UploadCloud className="size-7" />
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="text-base bold md:hidden">
              {isDragActive ? "تصویر را رها کنید" : "انتخاب تصویر"}
            </span>

            <span className="text-base bold hidden md:block">
              {isDragActive
                ? "تصویر را رها کنید"
                : "تصویر خود را اینجا بکشید و رها کنید"}
            </span>

            <span className="text-sm text-(--text-secondary) md:hidden">
              برای انتخاب تصویر اینجا بزنید
            </span>

            <span className="text-xs text-(--text-secondary) hidden md:block">
              یا برای انتخاب تصویر کلیک کنید
            </span>
            <span className="text-xs text-(--text-secondary)">
              PNG, JPG, WEBP
            </span>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-(--student-border) flex flex-col items-center gap-4 p-5">
          <img
            src={selectedImage.preview}
            alt="پیش‌نمایش تصویر"
            className="size-40 rounded-2xl object-contain bg-(--filter-inputs)"
          />

          <div className="flex flex-col items-center gap-1 w-full">
            <span className="text-sm bold max-w-full truncate" dir="ltr">
              {selectedImage.file.name}
            </span>

            <span className="text-xs text-(--text-secondary)">
              تصویر آماده آپلود است
            </span>
          </div>

          <div className="grid grid-cols-[auto-auto] md:grid-cols-[1fr_auto_1fr] items-center gap-2">
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  disabled={isAddPending}
                  className="whitespace-nowrap w-fit row-start-2 md:row-start-1 justify-self-end px-4 h-10 rounded-full border border-(--student-border) flex gap-2 items-center justify-center cursor-pointer transition-all hover:bg-(--gray-400)/20 active:scale-95 disabled:opacity-50"
                >
                  <Crop className="size-4" />
                  ویرایش
                  <ChevronDown className="size-3.5" />
                </button>
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  sideOffset={8}
                  className="z-200 min-w-48 rounded-2xl bg-(--page-bg) border border-(--student-border) shadow-xl p-1.5"
                >
                  <DropdownMenu.Item
                    onSelect={() => handleOpenEditor("crop")}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm outline-none cursor-pointer hover:bg-(--gray-400)/20 focus:bg-(--gray-400)/20"
                  >
                    <Crop className="size-4" />
                    برش و چرخش تصویر
                  </DropdownMenu.Item>

                  <DropdownMenu.Item
                    onSelect={() => handleOpenEditor("paint")}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm outline-none cursor-pointer hover:bg-(--gray-400)/20 focus:bg-(--gray-400)/20"
                  >
                    <Paintbrush className="size-4" />
                    نقاشی روی تصویر
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>

            <button
              type="button"
              disabled={isAddPending}
              onClick={() => addProfilePic(selectedImage.file)}
              className="whitespace-nowrap w-fit col-span-2 md:col-span-1 row-start-1 justify-self-center px-4 h-10 rounded-full bg-(--main-blue) text-white flex items-center justify-center gap-2 cursor-pointer transition-all hover:opacity-85 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Check className="size-4" />
              تایید و آپلود
            </button>

            <button
              type="button"
              disabled={isAddPending}
              onClick={onCancel}
              className="whitespace-nowrap w-fit row-start-2 md:row-start-1 justify-self-start flex items-center justify-center gap-2 rounded-full border border-(--main-red) px-4 h-10 text-(--main-red) transition-colors hover:bg-(--main-red)/10 cursor-pointer"
            >
              <X className="size-4" />
              لغو
            </button>
          </div>
        </div>
      )}
      <EditorOptionsDialog
        showEditor={showEditor}
        setShowEditor={setShowEditor}
        editorType={editorType}
        selectedImage={selectedImage}
        handleEditorApply={handleEditorApply}
      />
    </>
  );
};
export default PictureDropzone;
