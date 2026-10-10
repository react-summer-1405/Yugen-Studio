import AuthImage from "../svg/authVisual.svg?react";
import AuthVisualTextContainer from "./AuthVisualTextContainer";
import MainLogo from "../../../common/components/MainLogo";

const AuthVisualPanel = () => {
  return (
    <aside
      dir="rtl"
      className="hidden flex-1 min-h-full flex-col rounded-4xl bg-(--auth-visual-bg) p-8 lg:flex"
    >
      <div className="flex items-center gap-2">
        <MainLogo addClassLogo="h-12" />
      </div>
      <AuthVisualTextContainer />
      <div className="flex flex-1 items-center justify-center">
        <AuthImage className="size-full lg:max-w-80 2xl:max-w-110 object-contain" />
      </div>
    </aside>
  );
};

export default AuthVisualPanel;
