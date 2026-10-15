import { Dialog } from "radix-ui";
import ActionBtn from "../../../common/components/ActionBtn";
import MenuIcon from "../svg/menu2.svg?react";

const MobileModeSideNav = () => {
  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <ActionBtn
          addClass={"bg-(--action-bg) flex items-center justify-center"}
        >
          <MenuIcon className="size-5" />
        </ActionBtn>
      </Dialog.Trigger>
      
      <Dialog.Portal>
        <Dialog.Overlay />
        <Dialog.Content>
          <Dialog.Title />
          <Dialog.Description />
          <Dialog.Close />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
export default MobileModeSideNav;
