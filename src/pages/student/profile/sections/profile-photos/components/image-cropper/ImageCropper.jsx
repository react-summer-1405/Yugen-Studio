import { useTranslation } from "react-i18next";
import { useRef, useState } from "react";
import { Cropper } from "react-advanced-cropper";
import "react-advanced-cropper/dist/style.css";
import {
  RotateCcw,
  RotateCw,
  FlipHorizontal,
  FlipVertical,
  ZoomIn,
  ZoomOut,
  RefreshCcw,
  Check,
  X,
} from "lucide-react";
import RotationSlider from "./RotationsSlider";
import { fitStencilToImage } from "advanced-cropper/showcase/mobile";

const ImageCropper = ({ image, onApply, onCancel }) => {
  const { t } = useTranslation(["student", "common"]);
  const cropperRef = useRef(null);
  const [rotation, setRotation] = useState(0);

  const handleApply = () => {
    const canvas = cropperRef.current?.getCanvas({
      maxWidth: 1024,
      maxHeight: 1024,
      imageSmoothingQuality: "high",
    });

    canvas?.toBlob((blob) => {
      blob && onApply(blob);
    }, "image/png");
  };

  const handleCropperUpdate = (cropper) => {
    const angle = cropper.getState()?.transforms.rotate ?? 0;
    const adjustment = angle - Math.round(angle / 90) * 90;

    setRotation((prev) => (adjustment === -45 && prev > 0 ? 45 : adjustment));
  };

  const actionBtnStyle =
    "size-10 rounded-full border border-(--student-border) flex items-center justify-center cursor-pointer transition-all hover:bg-(--gray-400)/20 active:scale-95";

  return (
    <div className="flex flex-col gap-4">
      <Cropper
        ref={cropperRef}
        onUpdate={handleCropperUpdate}
        src={image}
        postProcess={fitStencilToImage}
        stencilProps={{
          aspectRatio: 1,
          grid: true,
        }}
        className="w-full h-64 md:h-96 rounded-2xl overflow-hidden bg-(--filter-inputs)!"
      />
      <RotationSlider
        value={rotation}
        onChange={(angle) =>
          cropperRef.current?.rotateImage(angle, {
            transitions: false,
            interaction: true,
            immediately: true,
          })
        }
        onEnd={() => cropperRef.current?.transformImageEnd()}
      />
      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          className={actionBtnStyle}
          onClick={() => cropperRef.current?.rotateImage(-90)}
          title={t("profile.pictures.cropper.rotateLeft")}
        >
          <RotateCcw className="size-5" />
        </button>

        <button
          type="button"
          className={actionBtnStyle}
          onClick={() => cropperRef.current?.rotateImage(90)}
          title={t("profile.pictures.cropper.rotateRight")}
        >
          <RotateCw className="size-5" />
        </button>

        <button
          type="button"
          className={actionBtnStyle}
          onClick={() => cropperRef.current?.flipImage(true, false)}
          title={t("profile.pictures.cropper.flipHorizontal")}
        >
          <FlipHorizontal className="size-5" />
        </button>

        <button
          type="button"
          className={actionBtnStyle}
          onClick={() => cropperRef.current?.flipImage(false, true)}
          title={t("profile.pictures.cropper.flipVertical")}
        >
          <FlipVertical className="size-5" />
        </button>

        <button
          type="button"
          className={actionBtnStyle}
          onClick={() => cropperRef.current?.zoomImage(1.2)}
          title={t("profile.pictures.cropper.zoomIn")}
        >
          <ZoomIn className="size-5" />
        </button>

        <button
          type="button"
          className={actionBtnStyle}
          onClick={() => cropperRef.current?.zoomImage(1 / 1.2)}
          title={t("profile.pictures.cropper.zoomOut")}
        >
          <ZoomOut className="size-5" />
        </button>

        <button
          type="button"
          className={actionBtnStyle}
          onClick={() => cropperRef.current?.reset()}
          title={t("profile.pictures.cropper.reset")}
        >
          <RefreshCcw className="size-5" />
        </button>
      </div>
      <div className="flex items-center justify-start gap-2 pt-4 border-t border-(--student-border)">
        <button
          type="button"
          onClick={handleApply}
          className="px-4 h-10 rounded-full bg-(--main-blue) text-white flex items-center justify-center gap-2 cursor-pointer transition-all hover:opacity-85 active:scale-95"
        >
          <Check className="size-4" />
          {t("common:buttons.applyChanges")}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="flex items-center justify-center gap-2 rounded-full border border-(--main-red) px-4 h-10 text-(--main-red) transition-colors hover:bg-(--main-red)/10 cursor-pointer"
        >
          <X className="size-4" />
          {t("common:buttons.cancel")}
        </button>
      </div>
    </div>
  );
};

export default ImageCropper;
