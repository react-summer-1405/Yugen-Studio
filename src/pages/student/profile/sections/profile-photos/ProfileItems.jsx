import { useTranslation } from "react-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import MoreIcon from "../../../../../common/svg/more-vertical-circle.svg?react";
import { DropdownMenu } from "radix-ui";
import {
  deleteProfileImage,
  selectProfileImage,
} from "../../../../../core/services/user/user.service";
import { toast } from "@/components/ui/toast";
import Select from "../../../svg/select-img.svg?react";
import { Trash2, ImageOff, Image, TrashOff } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

const ProfileItems = ({ src, isSelect = false, imageId }) => {
  const { t, i18n } = useTranslation("student");
  const queryClient = useQueryClient();

  const { mutate: deleteImage, isPending: isDeleting } = useMutation({
    mutationFn: deleteProfileImage,

    onSuccess: (response) => {
      toast.success(response?.data?.message || t("profile.pictures.deleted"), {
        icon: toastIcon(Trash2),
      });

      queryClient.invalidateQueries({
        queryKey: ["user", "details"],
      });
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || t("profile.pictures.operationError"),
        {
          icon: toastIcon(TrashOff),
        },
      );
    },
  });

  const { mutate: selectImage, isPending: isSelecting } = useMutation({
    mutationFn: selectProfileImage,

    onSuccess: (response) => {
      toast.success(response?.data?.message || t("profile.pictures.selected"), {
        icon: toastIcon(Image),
      });
      queryClient.invalidateQueries({
        queryKey: ["user", "details"],
      });
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || t("profile.pictures.operationError"),
        {
          icon: toastIcon(ImageOff),
        },
      );
    },
  });

  return (
    <div className="aspect-square overflow-hidden rounded-2xl bg-(--filter-inputs) transition hover:scale-[1.02] relative">
      <img
        src={src}
        alt={t("profile.pictures.profilePhoto")}
        className="size-full object-cover"
      />

      <DropdownMenu.Root dir={i18n.dir()}>
        <DropdownMenu.Trigger className="size-10 top-2 inset-s-2 absolute cursor-pointer flex items-center justify-center rounded-full bg-(--more-vertical-circle) text-(--more-vertical-circle-icon) shadow-md transition-all hover:scale-[1.07] outline-none">
          <MoreIcon className="size-5" />
        </DropdownMenu.Trigger>

        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="start"
            sideOffset={7}
            className="z-100 min-w-48 max-w-100 rounded-xl bg-(--page-bg) p-1 shadow-lg"
          >
            <DropdownMenu.Arrow
              width={14}
              height={7}
              className="fill-(--page-bg)"
            />
            <DropdownMenu.Item
              disabled={isSelect || isDeleting || isSelecting}
              onSelect={() => selectImage(imageId)}
              className="px-3 py-2.5 text-sm cursor-pointer rounded-lg text-(--text-primary) outline-none data-highlighted:bg-(--surface-secondary-hover) data-disabled:opacity-40"
            >
              {t("profile.pictures.setMain")}
            </DropdownMenu.Item>

            <DropdownMenu.Item
              disabled={isDeleting || isSelecting}
              onSelect={() => deleteImage(imageId)}
              className="px-3 py-2.5 text-sm cursor-pointer rounded-lg text-(--main-red) outline-none data-highlighted:bg-(--surface-secondary-hover)"
            >
              {t("profile.pictures.delete")}
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>

      {isSelect && (
        <Select className="size-10 top-2 inset-s-14 absolute shadow-md rounded-full" />
      )}
    </div>
  );
};

export default ProfileItems;
