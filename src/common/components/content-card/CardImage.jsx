import { setCardImageUrl } from "@/utils/setCardImageUrl";

const CardImage = ({ image }) => {
  const imageUrl = setCardImageUrl(image);

  return (
    <div className="w-full h-65 sm:h-77 rounded-4xl overflow-hidden shadow-sm cursor-pointer">
      <img
        src={imageUrl}
        alt="card photo"
        className="w-full h-full object-cover"
      />
    </div>
  );
};
export default CardImage;
