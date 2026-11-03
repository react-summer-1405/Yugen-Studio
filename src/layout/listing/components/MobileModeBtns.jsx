import { Dialog } from "radix-ui";
import CancelIcon from "../svg/cancelIcon.svg?react";
import { useEffect, useState } from "react";
import { Drawer } from "vaul";

const MobileModeBtns = ({ text, Icon, children, isFilter = false }) => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");

    media.addEventListener("change", (el) => {
      if (el.matches) setOpen(false);
    });
  }, []);

  return (
    <Drawer.Root
      open={open}
      onOpenChange={() => {
        setOpen((prev) => !prev);
      }}
    >
      <Drawer.Trigger className="h-10 px-4 rounded-full bg-(--action-bg) text-(--white) flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95">
        <Icon className="size-4" />
        <span>{text}</span>
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Overlay className="fixed top-0 left-0 inset-0 z-60 bg-black/50 backdrop-blur-[2px] md:hidden" />
        <Drawer.Content
          className={`fixed bottom-0 left-0 z-70 flex w-full flex-col rounded-t-[28px] bg-(--page-bg) text-(--text-primary) shadow-2xl outline-none md:hidden ${
            isFilter ? "h-[calc(100dvh-5rem)]" : "max-h-[75dvh] pb-20"
          }`}
        >
          <div className="flex shrink-0 items-center justify-between px-5 pt-4 pb-3 mt-2">
            <Drawer.Title className="text-lg bold">{text}</Drawer.Title>
            <span
              className="px-3 py-1 rounded-full border border-(--sort-border) flex items-center justify-center gap-1 text-(--sort-border) cursor-pointer transition-all hover:bg-(--sort-border)/10"
              onClick={() => {
                setOpen((prev) => !prev);
              }}
            >
              بستن
              <CancelIcon className="size-3" />
            </span>
          </div>
            <Drawer.Close>
              <div className="mx-auto mt-2 h-1.5 w-11 shrink-0 rounded-full bg-(--gray-400) absolute top-0 left-1/2 -translate-x-1/2" />
            </Drawer.Close>
          <div
            className={`mx-auto w-full max-w-150 md:hidden ${
              isFilter ? "px-7" : "flex flex-wrap gap-5 mt-5 px-3"
            }`}
          >
            {children}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};
export default MobileModeBtns;
