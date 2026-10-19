import MoreIcon from "../../../../../common/svg/more-vertical-circle.svg?react";
import Peppe from "../../../../../assets/image/profile/Peppe.png";
import Froge from "../../../../../assets/image/profile/Froge.png";
import Lady from "../../../../../assets/image/profile/Lady.png";
import Smeed from "../../../../../assets/image/profile/Smeed.png";

const ProfileItems = ({ src }) => {
  return (
    <div className="aspect-square overflow-hidden rounded-2xl bg-(--filter-inputs) relative">
      <img src={src} alt="تصویر پروفایل" className="size-full object-cover" />

      <button
        type="button"
        className="size-10 top-2 right-2 cursor-pointer flex items-center justify-center rounded-full bg-(--more-vertical-circle) text-(--more-vertical-circle-icon) shadow-sm transition-all hover:scale-[1.07] absolute"
      >
        <MoreIcon className="size-5" />
      </button>
    </div>
  );
};

const ProfilePhotos = () => {
  return (
    <section className="flex min-w-0 flex-col gap-4">
      <button
        type="button"
        className="w-fit px-4 py-2.5 rounded-full bg-(--main-blue) text-sm bold text-(--white) cursor-pointer transition duration-200 hover:opacity-85 active:scale-[0.95]"
      >
        + اضافه کردن عکس
      </button>

      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        <ProfileItems src={Peppe} />
        <ProfileItems src={Froge} />
        <ProfileItems src={Lady} />
        <ProfileItems src={Smeed} />
      </div>
    </section>
  );
};

export default ProfilePhotos;
