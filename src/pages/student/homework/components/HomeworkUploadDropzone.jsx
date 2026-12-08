import { useState } from "react";
import { Dialog } from "radix-ui";
import { useDropzone } from "react-dropzone";
import { useMutation } from "@tanstack/react-query";
import { File, UploadCloud, X, LoaderCircle } from "lucide-react";
import { submitHomework } from "@/core/services/homework/homework.service";
import { toast } from "@/components/ui/toast";
import { useTranslation } from "react-i18next";

const HomeworkUploadDropzone = ({ homework, open, onOpenChange }) => {
  const { t } = useTranslation(["student", "common"]);
  const [files, setFiles] = useState([]);

  const { mutate: uploadHomework, isPending } = useMutation({
    mutationFn: submitHomework,
    onSuccess: (response) => {
      if (!response.data.success) {
        toast.error(response?.data?.message || t("homework.errors.upload"));
        return;
      }
      toast.success(response?.data?.message || t("homework.upload.success"));
      setFiles([]);
      onOpenChange(false);
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || t("homework.errors.upload"),
      );
    },
  });

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: true,
    disabled: isPending,
    onDropAccepted: (acceptedFiles) => {
      setFiles((prev) => [...prev, ...acceptedFiles]);
    },
  });

  const handleOpenChange = (value) => {
    if (isPending) return;

    if (!value) setFiles([]);

    onOpenChange(value);
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="reserve-overlay backdrop-blur-xs fixed inset-0 z-100 bg-black/50" />

        <Dialog.Content className="reserve-sheet fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-101 w-[calc(100%-32px)] max-w-lg max-h-[85dvh] overflow-y-auto p-5 rounded-3xl bg-(--page-bg) flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <Dialog.Title className="text-lg bold">
              {t("homework.upload.title")}
            </Dialog.Title>

            <Dialog.Close asChild>
              <button
                disabled={isPending}
                className="size-9 shrink-0 rounded-full bg-(--filter-inputs) flex items-center justify-center cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Description className="text-sm text-(--text-secondary) wrap-break-word">
            {homework?.hwTitle}
          </Dialog.Description>

          <div
            {...getRootProps()}
            className={`flex flex-col items-center justify-center gap-3 p-8 rounded-2xl border-2 border-dashed cursor-pointer transition-colors ${
              isDragActive
                ? "border-(--main-blue) bg-(--main-blue)/10"
                : "border-(--student-border) bg-(--filter-inputs)"
            }`}
          >
            <input {...getInputProps()} />

            <UploadCloud className="size-9 text-(--main-blue)" />

            <p className="text-sm bold">{t("homework.dropzone.dropFiles")}</p>

            <span className="text-xs text-(--text-secondary)">
              {t("homework.dropzone.dragAndDrop")}
            </span>
          </div>

          {!!files.length && (
            <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-xl bg-(--filter-inputs)"
                >
                  <File className="size-5 shrink-0 text-(--main-blue)" />

                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm" title={file.name}>
                      {file.name}
                    </p>

                    <span className="flex my-1 rtl:flex-row-reverse rtl:justify-end text-xs text-(--text-secondary)">
                      {(file.size / 1024).toFixed(1)} KB
                    </span>
                  </div>

                  <button
                    disabled={isPending}
                    onClick={() =>
                      setFiles((prev) => prev.filter((_, i) => i !== index))
                    }
                    className="size-8 shrink-0 rounded-full text-(--main-red) flex items-center justify-center cursor-pointer hover:bg-(--main-red)/10"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            disabled={!files.length || isPending || !homework}
            onClick={() => uploadHomework({ homework, files })}
            className="w-full py-3 rounded-full bg-(--main-blue) text-white flex items-center justify-center gap-2 bold cursor-pointer transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? (
              <LoaderCircle className="size-5 animate-spin" />
            ) : (
              <UploadCloud className="size-5" />
            )}

            {isPending
              ? t("homework.upload.uploading")
              : t("homework.dropzone.confirmUpload")}
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default HomeworkUploadDropzone;
