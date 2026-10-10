import { Outlet } from "react-router-dom";
import AuthVisualPanel from "./components/AuthVisualPanel";

const AuthLayout = () => {
  return (
    <main>
      <section className="m-auto min-h-screen flex flex-row-reverse overflow-hidden p-6 lg:gap-0 2xl:gap-8">
        <AuthVisualPanel />
        <div className="flex flex-1 items-center justify-center">
          <Outlet />
        </div>
      </section>
    </main>
  );
};

export default AuthLayout;
