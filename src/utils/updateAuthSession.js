import { removeItemFromStorages } from "./removeItemFromStorages";

export const updateAuthSession = (token, userId, rememberMe) => {
  removeItemFromStorages("token");
  removeItemFromStorages("userId");

  const storage = rememberMe ? localStorage : sessionStorage;

  storage.setItem("token", token);
  storage.setItem("userId", String(userId));
};
