import { Link, useNavigate } from "react-router-dom";
import NotFoundImg from "./image/notFoundPageImage3.png";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <main className="mx-auto w-full max-w-380 min-h-[calc(95dvh-(180px))] flex items-center px-5 py-10 sm:px-8 md:py-8 lg:px-12 xl:px-14">
      <div className="w-full grid items-center gap-8 lg:grid-cols-12 lg:gap-6 xl:gap-12">
        <div className="order-2 text-center lg:order-1 lg:text-right lg:col-span-5">
          <span className="bold text-(--main-blue) text-lg sm:text-xl">
            خطای ۴۰۴
          </span>

          <h1 className="mt-4 text-[clamp(32px,4vw,66px)] leading-15 xl:leading-25 bold lg:mt-5">
            انگار از مسیر
            <br />
            <span className="text-(--main-blue)">یادگیری</span> خارج شدیم!
          </h1>

          <p className="mt-5 lg:mt-7 text-(--text-secondary) text-sm sm:text-base md:text-lg xl:text-xl leading-8 sm:leading-10">
            صفحه‌ای که دنبالش هستی پیدا نشد.
            <br />
            انتخاب کن کجا میخوای بری.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:items-center lg:mt-10 lg:justify-start">
            <Link
              to="/"
              className="h-14 leading-14 rounded-full bg-(--main-blue) px-7 text-sm sm:text-base bold text-(--white) transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
            >
              بازگشت به صفحه اصلی
            </Link>

            <Link
              to="/courses"
              className="h-14 leading-14 rounded-full border border-(--gray-400) px-7 text-sm sm:text-base bold transition-all duration-200 hover:-translate-y-0.5 hover:border-(--main-blue) hover:text-(--main-blue) active:translate-y-0"
            >
              مشاهده دوره‌ها
            </Link>
          </div>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mx-auto lg:mx-0 mt-7 lg:mt-8 cursor-pointer flex items-center gap-2 text-sm text-(--text-secondary) hover:gap-3 transition-all hover:text-(--main-blue)"
          >
            <span className="block -mt-2 rotate-180">➜</span>
            بازگشت به صفحه قبل
          </button>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7 h-full">
          <img
            src={NotFoundImg}
            alt="404"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </main>
  );
};

export default NotFoundPage;
