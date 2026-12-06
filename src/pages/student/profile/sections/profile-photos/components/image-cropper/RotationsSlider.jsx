//  FOUND READY COMPONENT ONLINE (LIKE RARE UI), DIDNT WRITE MYSELF

import { useState, useRef, useEffect } from "react";
import { DraggableArea } from "react-advanced-cropper";

const RotationSlider = ({ value = 0, onChange, onEnd }) => {
  const barsRef = useRef(null);
  const [width, setWidth] = useState(0);

  const step = 2.5;
  const density = 10;
  const min = -45;
  const max = 45;

  useEffect(() => {
    const element = barsRef.current;

    if (!element) return;

    const observer = new ResizeObserver(() => {
      setWidth(element.clientWidth);
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const radius = Math.max(1, Math.ceil(width / density / 2)) * step;

  const bars = Array.from(
    { length: (max - min + radius * 2) / step + 1 },
    (_, index) => min - radius + index * step,
  );

  const handleMove = (directions) => {
    const shift = -(directions.left / density) * step;

    const nextValue = Math.min(max, Math.max(min, value + shift));

    onChange(nextValue - value);
  };

  return (
    <div className="w-full max-w-72 mx-auto pt-6" dir="ltr">
      <DraggableArea
        onMove={handleMove}
        onMoveEnd={() => onEnd()}
        useAnchor={false}
      >
        <div
          ref={barsRef}
          className="relative w-full h-8 cursor-grab active:cursor-grabbing touch-none select-none"
        >
          {bars.map((bar) => {
            const distance = Math.abs(bar - value) / radius;

            if (distance >= 1) return null;

            const sign = Math.sign(bar - value);

            const position =
              50 +
              sign *
                50 *
                Math.pow(Math.sqrt(1 - Math.pow(1 - distance, 2)), 2.5);

            const opacity = Math.pow(1 - distance ** 2, 2);

            return (
              <span
                key={bar}
                className={`absolute top-1/2 -translate-y-1/2 w-0.5 rounded-full bg-(--text-primary) ${
                  bar === 0 ? "h-5" : "h-3.5"
                }`}
                style={{
                  left: `${position}%`,
                  opacity,
                }}
              />
            );
          })}

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-0.75 h-6 rounded-full bg-(--main-blue)">
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 text-xs bold text-(--main-blue)">
              {value.toFixed(1)}°
            </span>
          </div>
        </div>
      </DraggableArea>
    </div>
  );
};

export default RotationSlider;
