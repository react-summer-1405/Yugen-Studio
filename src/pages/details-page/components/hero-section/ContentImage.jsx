import { setCardImageUrl } from "@/utils/setCardImageUrl";

const ContentImage = ({ imageAddress }) => {
  const imageUrl = setCardImageUrl(imageAddress);
  return (
    <div className="relative flex-1 min-h-80 rounded-3xl overflow-hidden bg-(--main-blue)/20 shadow-sm">
      <img
        src={imageUrl}
        alt="card photo"
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  );
};
export default ContentImage;
