import AuthImage from "../svg/authVisual.svg?react";
import BahrLogo from "../../../common/svg/bahrLogo.svg?react";
import BahrText from "../../../common/svg/bahrText.svg?react";
import AuthVisualTextContainer from "./AuthVisualTextContainer";

const AuthVisualPanel = () => {
  return (
    <aside
      dir="rtl"
      className="flex flex-1 min-h-full flex-col rounded-4xl bg-[#F1F1F1] p-8 lg:p-10"
    >
      <div className="flex items-center gap-2">
        <BahrLogo className="h-12 w-auto" />
        <BahrText className="mt-2" />
      </div>
      <AuthVisualTextContainer />
      <div className="flex flex-1 items-center justify-center">
        <AuthImage className="size-full max-w-110 object-contain" />
      </div>
    </aside>
  );
};

export default AuthVisualPanel;
