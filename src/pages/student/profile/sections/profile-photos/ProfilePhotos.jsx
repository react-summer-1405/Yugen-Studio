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

const ProfilePhotos = () => {
  const { data, isLoading, isError, isFetching } = useUserDetails();

  const queryClient = useQueryClient();
  const { mutate, isPending: isAddPending } = useMutation({
    mutationFn: addProfileImage,

    onSuccess: (response) => {
      toast.success(response?.data?.message || "عکس با موفقیت اضافه شد", {
        icon: toastIcon(ImagePlus),
      });

      queryClient.invalidateQueries({
        queryKey: ["user", "details"],
      });
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message || "عملیات ناموفق", {
        icon: toastIcon(ImageOff),
      });
    },
  });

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
      <label
        htmlFor="selectFileImage"
        className="w-fit px-4 py-2.5 rounded-full bg-(--main-blue) text-sm bold text-(--white) cursor-pointer transition duration-200 hover:opacity-85 active:scale-[0.95]"
      >
        + اضافه کردن عکس
      </label>
      <input
        id="selectFileImage"
        disabled={isAddPending}
        type="file"
        className="sr-only"
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) mutate(file);
          e.target.value = "";
        }}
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
        {showError && <div>مشکلی در دریافت اطلاعات پیش امده!</div>}
        {showEmpty && <div>عکسی برای انتخاب اپلود نشده!</div>}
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
