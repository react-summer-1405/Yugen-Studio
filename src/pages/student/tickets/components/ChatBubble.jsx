const ChatBubble = ({ text, time, isMine }) => {
  return (
    <div className={`flex ${isMine ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-[85%] sm:max-w-[65%] px-4 py-3 rounded-2xl flex flex-col gap-2 ${
          isMine
            ? "bg-(--main-blue) text-(--white) rounded-ss-sm"
            : "bg-(--filter-inputs) text-(--text-primary) rounded-se-sm"
        }`}
      >
        <p dir="auto" className="whitespace-pre-wrap wrap-break-word leading-7 text-start">
          {text}
        </p>

        {time && <span dir="ltr" className="text-xs opacity-60 self-end">{time}</span>}
      </div>
    </div>
  );
};

export default ChatBubble;
