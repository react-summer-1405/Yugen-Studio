export const removeItemFromStorages = (itemName) => {
  localStorage.removeItem(itemName);
  sessionStorage.removeItem(itemName);
};
