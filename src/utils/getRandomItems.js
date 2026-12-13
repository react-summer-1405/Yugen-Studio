export const getRandomItems = ({ list = [], count = 5 }) => {
  const items = [...list];
  const randomItems = [];

  for (let i = 0; i < count ; i++) {
    const randomIndex = Math.floor(Math.random() * items.length);

    if (!randomItems.includes(items[randomIndex])) {
      randomItems.push(items[randomIndex]);
    }
  }

  return randomItems;
};
