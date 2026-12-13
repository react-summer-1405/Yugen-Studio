import { useTranslation } from "react-i18next";
// import Peppe from "../../../../../assets/image/profile/Peppe.jpg";
// import Froge from "../../../../../assets/image/profile/Froge.jpg";
// import Lady from "../../../../../assets/image/profile/Lady.jpg";
// import Smeed from "../../../../../assets/image/profile/Smeed.jpg";
import { useUserDetails } from "../../../../../hook/useUserDetails";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addProfileImage } from "../../../../../core/services/user/user.service";
import { toast } from "@/components/ui/toast";
import { getListViewState } from "../../../../../utils/getListViewState";
import FetchLoading from "../../../../../common/components/FetchLoading";
import ProfileItems from "./ProfileItems";
import { ImagePlus, ImageOff } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";
import { useDropzone } from "react-dropzone";
import { useState, useEffect } from "react";
import PictureDropzone from "./components/PictureDropzone";

const ProfilePhotos = () => {
  const { t } = useTranslation("student");
  const [selectedImage, setSelectedImage] = useState(null);
  const { data, isLoading, isError, isFetching } = useUserDetails();

  const queryClient = useQueryClient();
  const { mutate: addProfilePic, isPending: isAddPending } = useMutation({
    mutationFn: addProfileImage,

    onSuccess: (response) => {
      toast.success(response?.data?.message || t("profile.pictures.added"), {
        icon: toastIcon(ImagePlus),
      });
      setSelectedImage(null);

      queryClient.invalidateQueries({
        queryKey: ["user", "details"],
      });
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          t("profile.pictures.operationErrorProfilePhotos"),
        {
          icon: toastIcon(ImageOff),
        },
      );
    },
  });

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    multiple: false,
    disabled: isAddPending,
    onDropAccepted: (files) => {
      setSelectedImage({
        file: files[0],
        preview: URL.createObjectURL(files[0]),
      });
    },
    onDropRejected: () => {
      toast.error(t("profile.pictures.invalidFile"), {
        icon: toastIcon(ImageOff),
      });
    },
  });

  const handleImageApply = (blob) => {
    const file = new File([blob], selectedImage?.file?.name, {
      type: "image/png",
    });

    setSelectedImage({
      file,
      preview: URL.createObjectURL(file),
    });
  };

  useEffect(() => {
    return () => {
      if (selectedImage) {
        URL.revokeObjectURL(selectedImage.preview);
      }
    };
  }, [selectedImage]);

  const userImageList = data?.userImage;
  const hasData = userImageList?.length > 0;

  const {
    showSkeleton,
    showError,
    showEmpty,
    showList,
    showFetching,
    // showFiltering,
  } = getListViewState({
    isLoading,
    isError,
    isFetching,
    isPlaceholderData: false,
    hasData,
  });

  return (
    <section className="flex min-w-0 flex-col gap-4">
      <PictureDropzone
        addProfilePic={addProfilePic}
        getInputProps={getInputProps}
        getRootProps={getRootProps}
        isAddPending={isAddPending}
        isDragActive={isDragActive}
        selectedImage={selectedImage}
        onCancel={() => setSelectedImage(null)}
        onImageApply={handleImageApply}
      />
      {(showFetching || isAddPending) && <FetchLoading />}
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {/* <ProfileItems src={Peppe} />
        <ProfileItems src={Froge} />
        <ProfileItems src={Lady} />
        <ProfileItems src={Smeed} /> */}

        {showSkeleton &&
          [...Array(4)].map((_, index) => (
            <div
              key={index}
              className="aspect-square overflow-hidden rounded-2xl bg-(--filter-inputs) animate-pulse"
            />
          ))}
        {showError && <div>{t("profile.pictures.fetchError")}</div>}
        {showEmpty && <div>{t("profile.pictures.empty")}</div>}
        {showList &&
          userImageList.map(({ id, puctureAddress }) => (
            <ProfileItems
              key={id}
              src={puctureAddress}
              imageId={id}
              isSelect={data?.currentPictureAddress === puctureAddress}
            />
          ))}
      </div>
    </section>
  );
};

export default ProfilePhotos;
