import { useNavigate } from "react-router-dom";
import BahrLogo from "../svg/bahrLogo.svg";
import BahrText from "../svg/bahrText.svg";

const MainLogo = ({ addClass = "", addClassText = "", addClassLogo }) => {
  const navigateToPath = useNavigate();
  return (
    <div
      className={`w-fit h-10 flex items-center justify-end gap-1 ${addClass} cursor-pointer`}
      onClick={() => navigateToPath("/")}
    >
      <img src={BahrLogo} className={`h-full w-auto ${addClassLogo}`} />
      <img
        src={BahrText}
        alt="آکادمی کد نویسی بحر"
        className={`h-full w-auto ltr:-ml-2 ${addClassText}`}
      />
    </div>
  );
};

export default MainLogo;
