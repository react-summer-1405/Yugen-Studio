import React from "react";
import { Link } from "react-router-dom";

const MobileMenuItems = ({ item }) => {
  return (
    <li key={item.path} className="border-b border-(--white)/40 mt-3">
      <Link
        to={item.path}
        className="block text-2xl bold transition-colors hover:text-(--white)/70 py-3">
        {item.title}
      </Link>
    </li>
  );
};

export default MobileMenuItems;
