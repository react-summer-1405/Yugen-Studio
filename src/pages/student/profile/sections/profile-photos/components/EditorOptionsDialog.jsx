import { useTranslation } from "react-i18next";
import FetchLoading from "@/common/components/FetchLoading";
import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { Suspense } from "react";
import ImageCropper from "./image-cropper/ImageCropper";
import ImagePaintEditor from "./image-paint-editor/ImagePaintEditor";

const EditorOptionsDialog = ({
  showEditor,
  setShowEditor,
  editorType,
  selectedImage,
  handleEditorApply,
}) => {
  const { t } = useTranslation(["student", "common"]);
  return (
    <Dialog.Root open={showEditor} onOpenChange={setShowEditor}>
      <Dialog.Portal>
        <Dialog.Overlay className="reserve-overlay fixed inset-0 z-200 bg-black/60 backdrop-blur-xs" />

        <Dialog.Content className="reserve-sheet fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-201 w-[calc(100%-32px)] max-w-xl max-h-[90dvh] overflow-y-auto rounded-3xl bg-(--page-bg) p-4 md:p-6 shadow-2xl outline-none">
          <div className="flex items-center justify-between mb-4">
            <Dialog.Title>
              {editorType === "crop" ? t("profile.pictures.editor.crop") : t("profile.pictures.editor.paint")}
            </Dialog.Title>

            <Dialog.Close asChild>
              <button
                type="button"
                className="size-9 rounded-full flex items-center justify-center cursor-pointer transition-all hover:bg-(--gray-400)/20 active:scale-95"
              >
                <X className="size-5" />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Description className="sr-only">
            {t("profile.pictures.editor.description")}
          </Dialog.Description>

          {selectedImage && (
            <Suspense fallback={<FetchLoading />}>
              {editorType === "crop" ? (
                <ImageCropper
                  image={selectedImage.preview}
                  onApply={handleEditorApply}
                  onCancel={() => setShowEditor(false)}
                />
              ) : (
                <ImagePaintEditor
                  image={selectedImage.preview}
                  onApply={handleEditorApply}
                  onCancel={() => setShowEditor(false)}
                />
              )}
            </Suspense>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
export default EditorOptionsDialog;
