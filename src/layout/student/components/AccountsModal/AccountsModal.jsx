import { Avatar, Dialog } from "radix-ui";
import { useState } from "react";
import AccountsModalHeader from "./components/AccountsModalHeader";
import { dateConversion } from "@/utils/dateConversion";
import LogoutIcon from "../../svg/logout.svg?react";
import LoginIcon from "../../svg/login.svg?react";
import CloseIcon from "@/common/svg/cross.svg?react";
import LogoutDropdown from "./components/LogoutDropdown";
import LoginDropdown from "./components/LoginDropdown";
import { useSelector } from "react-redux";
import { useSwitchAccount } from "@/hook/multi-account/useSwitchAccount";
import AddAccountForm from "./components/AddAccountForm";
import { useRemoveAccount } from "@/hook/multi-account/useRemoveAccount";
import RemoveAccountDropdown from "./components/RemoveAccountDropdown";
import AccountsSkeleton from "./components/AccountsSkeleton";

const AccountsModal = ({
  children,
  accounts = [],
  handleLogout,
  isAccountsLoading,
}) => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("list");
  const userId = useSelector((state) => state.auth.userId);

  const { mutate: switchAccount, isPending: isSwitching } = useSwitchAccount();
  const { mutate: removeAccount, isPending: isRemoving } = useRemoveAccount();

  const isPending = isSwitching || isRemoving;

  const handleOpenChange = (value) => {
    setOpen(value);
    if (!value) setStep("list");
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-100 bg-black/40 backdrop-blur-xs reserve-overlay" />

        <Dialog.Content
          dir="rtl"
          className="reserve-sheet fixed left-1/2 top-1/2 z-101 w-[calc(100%-32px)] max-w-109 h-160 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-(--page-bg) p-4 shadow-2xl outline-none flex flex-col gap-5"
        >
          <AccountsModalHeader />

          {step === "list" ? (
            isAccountsLoading ? (
              <AccountsSkeleton />
            ) : (
              <div className="flex flex-col gap-2 min-h-0 overflow-y-auto">
                {accounts.map((account) => {
                  const isActive = String(account.id) === String(userId);
                  return (
                    <div
                      key={account.id}
                      className={`flex items-center gap-3 rounded-2xl p-2 transition-colors ${
                        isActive
                          ? "bg-(--filter-inputs) order-first"
                          : "hover:bg-(--filter-inputs)/50"
                      }`}
                    >
                      <div className="flex flex-1 min-w-0 items-center gap-3">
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
                      </div>
                      {isActive ? (
                        <LogoutDropdown
                          handleLogout={handleLogout}
                          LogoutIcon={LogoutIcon}
                          isPending={isPending}
                        />
                      ) : (
                        <div className="flex items-center">
                          <RemoveAccountDropdown
                            handleRemove={() => removeAccount(account.id)}
                            CloseIcon={CloseIcon}
                            isPending={isPending}
                          />
                          <LoginDropdown
                            handleLogin={() => switchAccount(account.id)}
                            LoginIcon={LoginIcon}
                            isPending={isPending}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => setStep("add")}
                  className="flex flex-col items-center justify-center gap-2 mx-auto mt-5 text-sm text-(--text-secondary) hover:text-(--main-blue) cursor-pointer transition-colors"
                >
                  <span className="size-5 rounded-full border leading-6 text-2xl">
                    +
                  </span>
                  اضافه کردن حساب کاربری
                </button>
              </div>
            )
          ) : (
            <AddAccountForm onBack={() => setStep("list")} />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default AccountsModal;
