import React from "react";
import Twitter from "../svg/twitter.svg?react";
import Youtube from "../svg/youtube.svg?react";
import Telegram from "../svg/telegram.svg?react";
import Instagram from "../svg/instagram.svg?react";

const socials = [
  { Icon: Twitter, href: "#" },
  { Icon: Youtube, href: "#" },
  { Icon: Telegram, href: "#" },
  { Icon: Instagram, href: "#" },
];

const SocialGroupLinks = ({ ulClass = "", linkCLass = "", iconClass = "" }) => {
  return (
    <ul className={`flex items-center justify-center gap-5 ${ulClass}`}>
      {socials.map(({ Icon, href }, index) => (
        <a
          key={index}
          href={href}
          className={`size-12 flex items-center justify-center rounded-full ${linkCLass}`}
        >
          <Icon className={`size-7 ${iconClass}`} />
        </a>
      ))}
    </ul>
  );
};

export default SocialGroupLinks;
