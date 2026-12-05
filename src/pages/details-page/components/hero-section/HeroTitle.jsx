import ShareQRCode from "@/common/components/ShareQRCode";

const HeroTitle = ({ title }) => {
  return (
    <div className="flex items-center justify-between gap-4">
      <h1 className="text-3xl bold text-(--text-primary)">{title}</h1>

      <ShareQRCode />
    </div>
  );
};

export default HeroTitle;
