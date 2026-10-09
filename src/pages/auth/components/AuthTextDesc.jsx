const AuthTextDesc = ({ text, desc }) => {
  return (
    <>
      <h1 className="text-[28px] bold text-(--text-primary)">{text}</h1>
      <p className="mt-2 text-[16px] text-[#707070]">{desc}</p>
    </>
  );
};
export default AuthTextDesc;
