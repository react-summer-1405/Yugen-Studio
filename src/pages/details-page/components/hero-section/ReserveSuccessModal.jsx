import { Dialog } from "radix-ui";
import { Drawer } from "vaul";
import { Link } from "react-router-dom";
import { useState } from "react";
import ReserveCard from "./reserve-modal/ReserveCard";
import { useTranslation } from "react-i18next";

const mobileSnapPoints = [0.5, 1];

const ReserveSuccessModal = ({ isOpen, setIsOpen, reserveInfo }) => {
  const { t } = useTranslation(["courses", "student"]);
  const isDesktop = window.matchMedia("(min-width: 640px)").matches;
  const Modal = isDesktop ? Dialog : Drawer;

  const [snap, setSnap] = useState(mobileSnapPoints[0]);

  return (
    <Modal.Root
      open={isOpen}
      onOpenChange={setIsOpen}
      {...(!isDesktop && {
        snapPoints: mobileSnapPoints,
        activeSnapPoint: snap,
        setActiveSnapPoint: setSnap,
        handleOnly: true,
        fadeFromIndex: 0,
      })}
    >
      <Modal.Portal>
        <Modal.Overlay className="fixed inset-0 z-200 bg-black/60 backdrop-blur-xs reserve-overlay" />

        <Modal.Content
          dir="rtl"
          className={`${isDesktop && "reserve-sheet"} fixed bottom-0 left-0 z-201 h-dvh w-full rounded-t-4xl bg-(--page-bg) text-(--text-primary) shadow-2xl outline-none sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:h-auto sm:w-108 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-4xl`}
        >
          <div className="flex h-[calc(100dvh-var(--snap-point-height))] flex-col overflow-y-auto p-6 pt-3 transition-[height] duration-500 ease-out sm:h-auto sm:p-6">
            {!isDesktop && (
              <div className="mb-4 cursor-grab group">
                <div className="bg-(--input-placeholder)/25 transition-colors w-14 h-1.5 mx-auto rounded-full group-hover:bg-(--input-placeholder)/35"></div>
                <Drawer.Handle
                  style={{ width: "100%", backgroundColor: "transparent" }}
                ></Drawer.Handle>
              </div>
            )}

            <Modal.Title
              dir="auto"
              className="text-center text-xl bold text-(--main-blue)"
            >
              {t("reservation.success")}
            </Modal.Title>

            <div className="flex items-center justify-between">
              <div className="mt-5 flex flex-col">
                <div className="flex items-end gap-2">
                  <div className="flex flex-col items-center">
                    <div className="h-15 w-1 translate-y-px rounded-t-full bg-(--main-blue)" />
                    <div className="size-6 rounded-full border-[6px] border-(--main-blue) bg-(--page-bg)" />
                  </div>
                  <h3 className="text-lg bold">
                    {t("student:dashboard.reservations.title")}
                  </h3>
                </div>

                <div className="flex items-end gap-2">
                  <div className="mt-2 flex flex-col items-center">
                    <div className="h-15 border-r-4 border-dashed border-(--gray-400)" />
                    <div className="size-6 rounded-full border-[6px] border-(--gray-400) bg-(--page-bg)" />
                  </div>
                  <h3 className="text-lg bold">
                    {t("student:dashboard.courses.title")}
                  </h3>
                </div>
              </div>

              <Modal.Description
                dir="auto"
                className="mb-5 w-60 self-end pt-2 pb-4 text-justify leading-7 text-(--text-secondary)"
              >
                {t("reservation.approvalMessageStart")}
                <strong className="font-bold text-(--text-primary)">
                  {t("student:dashboard.courses.title")}
                </strong>

                {t("reservation.approvalMessageEnd")}
              </Modal.Description>
            </div>
            {!isDesktop && snap === 1 && (
              <ReserveCard reserveInfo={reserveInfo} />
            )}

            <div className="mt-auto flex justify-between gap-4 pt-6 sm:mt-10 sm:pt-0">
              <Link
                to="/student/reservations"
                onClick={() => setIsOpen(false)}
                className="flex-3 rounded-full bg-(--main-blue) py-3 text-center text-xl bold text-white transition-all duration-200 hover:opacity-90 active:scale-95 cursor-pointer"
              >
                {t("student:dashboard.reservations.title")}
              </Link>

              <Modal.Close asChild>
                <button
                  type="button"
                  className="flex-2 rounded-full bg-(--gray-400) py-3 text-xl bold text-(--text-primary) transition-all duration-200 hover:opacity-80 active:scale-95 cursor-pointer"
                >
                  {t("reservation.okay")}
                </button>
              </Modal.Close>
            </div>
          </div>
        </Modal.Content>
      </Modal.Portal>
    </Modal.Root>
  );
};

export default ReserveSuccessModal;
