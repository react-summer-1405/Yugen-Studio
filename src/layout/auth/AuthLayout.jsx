import { Outlet } from "react-router-dom";
import AuthVisualPanel from "./components/AuthVisualPanel";

const AuthLayout = () => {
  return (
    <main>
      <section className="m-auto min-h-screen flex flex-row-reverse max-w-[360] overflow-hidden p-6 md:gap-8">
        <AuthVisualPanel />
        <div className="flex flex-1 items-center justify-center">
          <Outlet />
        </div>
      </section>
    </main>
  );
};

export default AuthLayout;
