import { createElement } from "react";

export const toastIcon = (Icon) =>
  Icon
    ? createElement(Icon, {
        className: "size-4.5",
        strokeWidth: 2.75,
      })
    : undefined;
