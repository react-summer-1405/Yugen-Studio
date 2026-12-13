import Cookies from "js-cookie";
import { removeItemFromStorages } from "./removeItemFromStorages";

export const updateAuthSession = (token, userId, rememberMe) => {
  removeItemFromStorages("token");
  removeItemFromStorages("userId");
  removeItemFromStorages("rememberMe");

  const options = {
    expires: rememberMe ? 7 : undefined,
    sameSite: "lax",
    secure: window.location.protocol === "https:",
  };

  Cookies.set("token", token, options);
  Cookies.set("userId", String(userId), options);
  Cookies.set("rememberMe", String(rememberMe), options);
};