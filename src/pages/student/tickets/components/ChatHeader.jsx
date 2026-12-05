import { ArrowRight, Headset } from "lucide-react";
import { Link } from "react-router-dom";

const ChatHeader = ({ chat }) => {
  return (
    <div className="flex items-center gap-3 pb-4 border-b border-(--gray-400)">
      <div className="size-12 shrink-0 rounded-full bg-(--main-blue)/10 text-(--main-blue) flex items-center justify-center">
        <Headset className="size-6" />
      </div>
      <div className="flex flex-col gap-1">
        <h2 className="text-lg bold">{chat?.problem}</h2>
      </div>
      <Link
        to="/student/tickets"
        className="ms-auto size-10 rounded-full border border-(--gray-400) flex items-center justify-center transition hover:bg-(--surface-secondary)"
      >
        <ArrowRight className="size-5 ltr:rotate-0 rtl:rotate-180" />
      </Link>
    </div>
  );
};

export default ChatHeader;
