import Cookies from "js-cookie";

export const removeItemFromStorages = (itemName) => {
  localStorage.removeItem(itemName);
  sessionStorage.removeItem(itemName);

  Cookies.remove(itemName, {
    sameSite: "lax",
    secure: window.location.protocol === "https:",
  });
};
