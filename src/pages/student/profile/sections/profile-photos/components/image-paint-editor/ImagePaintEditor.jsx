import { useTranslation } from "react-i18next";
import { useRef, useState } from "react";
import { ReactSketchCanvas } from "react-sketch-canvas";
import { Pencil, Eraser, Undo2, Redo2, Trash2, Check, X } from "lucide-react";

const ImagePaintEditor = ({ image, onApply, onCancel }) => {
  const { t } = useTranslation(["student", "common"]);
  const canvasRef = useRef(null);

  const [strokeColor, setStrokeColor] = useState("#3772ff");
  const [strokeWidth, setStrokeWidth] = useState(5);
  const [isErasing, setIsErasing] = useState(false);

  const colors = [
    "#3772ff",
    "#ef4444",
    "#f59e0b",
    "#22c55e",
    "#a855f7",
    "#ffffff",
    "#171717",
  ];

  const actionBtnStyle =
    "size-10 rounded-full border border-(--student-border) flex items-center justify-center cursor-pointer transition-all hover:bg-(--gray-400)/20 active:scale-95";

  const handlePen = () => {
    setIsErasing(false);
    canvasRef.current?.eraseMode(false);
  };

  const handleEraser = () => {
    setIsErasing(true);
    canvasRef.current?.eraseMode(true);
  };

  const handleApply = async () => {
    const dataUrl = await canvasRef.current.exportImage("png");
    const response = await fetch(dataUrl);
    const blob = await response.blob();

    onApply(blob);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full max-w-96 aspect-square mx-auto rounded-2xl overflow-hidden">
        <ReactSketchCanvas
          ref={canvasRef}
          width="100%"
          height="100%"
          backgroundImage={image}
          exportWithBackgroundImage
          preserveBackgroundImageAspectRatio="xMidYMid meet"
          canvasColor="transparent"
          strokeColor={strokeColor}
          strokeWidth={strokeWidth}
          eraserWidth={strokeWidth}
          className="border-0!"
        />
      </div>

      <div className="flex items-center justify-center gap-2">
        {colors.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => {
              setStrokeColor(color);
              handlePen();
            }}
            style={{ backgroundColor: color }}
            className={`size-7 rounded-full border border-(--student-border) cursor-pointer transition-all active:scale-90 ${
              strokeColor === color && !isErasing
                ? "ring-2 ring-offset-2 ring-(--main-blue) ring-offset-(--page-bg)"
                : ""
            }`}
          />
        ))}

        <input
          type="color"
          value={strokeColor}
          onChange={(e) => {
            setStrokeColor(e.target.value);
            handlePen();
          }}
          className="size-8 cursor-pointer bg-transparent"
        />
      </div>

      <div className="flex items-center justify-center gap-3">
        <span className="text-sm text-(--text-secondary)">
          {isErasing
            ? t("profile.pictures.paint.eraserWidth")
            : t("profile.pictures.paint.penWidth")}
        </span>

        <input
          type="range"
          min={1}
          max={30}
          value={strokeWidth}
          onChange={(e) => setStrokeWidth(Number(e.target.value))}
          className="w-full max-w-48 cursor-pointer"
          dir="ltr"
        />

        <span className="text-sm w-10" dir="ltr">
          {strokeWidth}px
        </span>
      </div>

      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={handlePen}
          title={t("profile.pictures.paint.pen")}
          className={`${actionBtnStyle} ${
            !isErasing ? "bg-(--main-blue)/10 text-(--main-blue)" : ""
          }`}
        >
          <Pencil className="size-5" />
        </button>

        <button
          type="button"
          onClick={handleEraser}
          title={t("profile.pictures.paint.eraser")}
          className={`${actionBtnStyle} ${
            isErasing ? "bg-(--main-blue)/10 text-(--main-blue)" : ""
          }`}
        >
          <Eraser className="size-5" />
        </button>

        <button
          type="button"
          onClick={() => canvasRef.current?.redo()}
          title={t("profile.pictures.paint.redo")}
          className={actionBtnStyle}
        >
          <Redo2 className="size-5" />
        </button>

        <button
          type="button"
          onClick={() => canvasRef.current?.undo()}
          title={t("profile.pictures.paint.undo")}
          className={actionBtnStyle}
        >
          <Undo2 className="size-5" />
        </button>

        <button
          type="button"
          onClick={() => canvasRef.current?.clearCanvas()}
          title={t("profile.pictures.paint.clearDrawings")}
          className={`${actionBtnStyle} text-(--main-red)`}
        >
          <Trash2 className="size-5" />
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

export default ImagePaintEditor;
