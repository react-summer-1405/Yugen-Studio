import { Dialog } from "radix-ui";
import { useTranslation } from "react-i18next";
import CloseIcon from "@/common/svg/cross.svg?react";

const AccountsModalHeader = () => {
  const { t } = useTranslation("student");

  return (
    <div className="flex items-center justify-between gap-3">
      <Dialog.Title className="bold text-lg sm:text-xl text-(--text-primary)">
        {t("accounts.title")}
      </Dialog.Title>
      <Dialog.Close asChild>
        <button
          type="button"
          className="text-xl lg:text-lg flex items-center gap-2 rounded-full border border-(--main-red) px-4 py-1.5 text-(--main-red) transition-colors hover:bg-(--main-red)/10 cursor-pointer"
        >
          <CloseIcon className="stroke-(--main-red)" />
          {t("buttons.close", { ns: "common" })}
        </button>
      </Dialog.Close>
    </div>
  );
};
export default AccountsModalHeader;
