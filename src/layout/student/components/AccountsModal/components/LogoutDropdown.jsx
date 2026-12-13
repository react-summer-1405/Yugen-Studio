import { DropdownMenu } from "radix-ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const LogoutDropdown = ({ handleLogout, LogoutIcon, isPending }) => {
  const { t, i18n } = useTranslation("student");
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu.Root
      dir={i18n.dir()}
      open={open}
      onOpenChange={(value) => !isPending && setOpen(value)}
    >
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className="size-9 shrink-0 flex items-center justify-center rounded-full cursor-pointer transition hover:bg-(--gray-400)/50 active:scale-[0.95] text-(--logout-red)"
        >
          <LogoutIcon className="size-5" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side="bottom"
          align="end"
          sideOffset={3}
          className="search-box z-110 w-60 rounded-2xl bg-(--page-bg) border border-(--student-border) p-3 shadow-xl outline-none"
        >
          <DropdownMenu.Label className="bold text-sm text-(--text-primary) mb-3">
            {t("sidebar.logoutConfirm")}
          </DropdownMenu.Label>
          <div className="flex items-center gap-2">
            <DropdownMenu.Item
              disabled={isPending}
              onSelect={(e) => {
                e.preventDefault();
                handleLogout();
              }}
              className="text-center rounded-full bg-(--logout-red) text-(--white) text-xs bold px-6 py-2.5 cursor-pointer outline-none transition hover:opacity-80"
            >
              {isPending
                ? t("accounts.loggingOut")
                : t("accounts.logout")}
            </DropdownMenu.Item>
            <DropdownMenu.Item className="text-center rounded-full bg-(--filter-inputs) text-(--text-primary) text-xs bold px-6 py-3 cursor-pointer outline-none transition hover:opacity-80">
              {t("buttons.cancel", { ns: "common" })}
            </DropdownMenu.Item>
          </div>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
export default LogoutDropdown;
