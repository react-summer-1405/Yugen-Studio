export const createSelectOptions = ({ data, value, text }) => {
  const list = data.map((el) => ({ value: String(el[value]), text: el[text] }));

  const test = new Map(list.map((item) => [item.value, item]));

  return [...test.values()];
};
