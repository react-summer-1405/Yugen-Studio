import { useState } from "react";
import { Dialog } from "radix-ui";
import ActionBtn from "../../../common/components/ActionBtn";
import StudentSidebar from "../StudentSidebar";
import MenuIcon from "../svg/menu2.svg?react";
// import CloseIcon from '../svg/'

const MobileModeSideNav = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild>
          <ActionBtn addClass="bg-(--action-bg) flex items-center justify-center">
            <MenuIcon className="size-5" />
          </ActionBtn>
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 reserve-overlay" />

          <Dialog.Content className="fixed top-0 right-0 z-50 h-dvh w-[85%] max-w-80 overflow-y-auto bg-(--student-shell-bg) text-(--white) shadow-2xl outline-none student-scroll student-mobile-sidebar">
            <Dialog.Close asChild>
              <ActionBtn
                addClass={"cursor-pointer text-center absolute left-0 top-4"}
              >
                ✖
              </ActionBtn>
            </Dialog.Close>

            <StudentSidebar onClick={() => setOpen(false)} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

export default MobileModeSideNav;
