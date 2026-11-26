import { Avatar, Dialog, DropdownMenu } from "radix-ui";
import { useState } from "react";
import AccountsModalHeader from "./components/AccountsModalHeader";
import { dateConversion } from "@/utils/dateConversion";
import { useDispatch } from "react-redux";
import LogoutIcon from "../../svg/logout.svg?react";
import LogoutConfirmIcon from "../../svg/logoutConfirmIcon.svg?react";
import DangerAlert from "@/common/components/DangerAlert";
import LogoutDropdown from "./components/LogoutDropdown";

const AccountsModal = ({ children, accounts = [], handleLogout }) => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-100 bg-black/40 backdrop-blur-[2px]" />

        <Dialog.Content
          dir="rtl"
          className="reserve-sheet fixed left-1/2 top-1/2 z-101 w-[calc(100%-32px)] max-w-109 h-160 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-(--page-bg) p-4 shadow-2xl outline-none flex flex-col gap-5"
        >
          <AccountsModalHeader />

          <div className="flex flex-col gap-2 min-h-0 overflow-y-auto">
            {accounts.map((account) => {
              return (
                <div
                  key={account.id}
                  className="flex items-center gap-3 rounded-2xl p-2 transition-colors bg-(--filter-inputs)"
                >
                  <Avatar.Root className="size-14 shrink-0 rounded-full overflow-hidden bg-(--filter-inputs)">
                    <Avatar.Image
                      src={account.currentPictureAddress}
                      alt={account.fName}
                      className="size-full object-cover"
                    />
                    <Avatar.Fallback className="size-full flex items-center justify-center bg-(--main-blue)/10 text-(--main-blue) bold">
                      {account.fullName?.charAt(0) || "؟"}
                    </Avatar.Fallback>
                  </Avatar.Root>
                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <h3 className="bold text-base sm:text-lg truncate text-(--text-primary)">
                      {account?.fName || ""} {account?.lName || ""}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-(--text-secondary)">
                      <span dir="ltr">
                        {dateConversion(account.insertDate)}
                      </span>
                    </div>
                  </div>
                  <LogoutDropdown
                    handleLogout={handleLogout}
                    LogoutIcon={LogoutIcon}
                  />
                </div>
              );
            })}
            <button
              type="button"
              className="flex flex-col items-center justify-center gap-2 mx-auto mt-5 text-sm text-(--text-secondary) hover:text-(--main-blue) cursor-pointer transition-colors"
            >
              <span className="size-5 rounded-full border leading-6 text-2xl">
                +
              </span>
              اضافه کردن حساب کاربری
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default AccountsModal;
