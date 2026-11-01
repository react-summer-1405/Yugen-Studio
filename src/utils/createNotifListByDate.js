export const createNotifListByDate = (notifications) => {
  const list = new Set();
  notifications?.forEach((el) => {
    list.add(el.insertDate.slice(0, 10));
  });
  return Array.from(list);
};
