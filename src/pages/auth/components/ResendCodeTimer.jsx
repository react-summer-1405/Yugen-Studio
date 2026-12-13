import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const ResendCodeTimer = ({ handleResend }) => {
  const { t } = useTranslation("auth");
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setTimeout(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const remainingSeconds = time % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  const resendCode = async () => {
    if (seconds !== 0) return;

    const wasSuccessful = await handleResend();

    if (wasSuccessful) {
      setSeconds(60);
    }
  };

  return (
    <button
      type="button"
      onClick={resendCode}
      disabled={seconds !== 0}
      className="flex w-fit items-center gap-2 rounded-full bg-[#F7F7F7] px-5 py-2.5 text-[16px] font-semibold text-(--main-blue) cursor-pointer disabled:cursor-not-allowed"
    >
      <span>{t("otp.resendCode")}</span>
      {seconds !== 0 && <span>{formatTime(seconds)}</span>}
    </button>
  );
};

export default ResendCodeTimer;
