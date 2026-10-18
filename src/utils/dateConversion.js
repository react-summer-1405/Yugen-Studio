export const dateConversion = (date, format = "numeric") => {
  const newDate = new Date(date);
  const options = {
    year: "numeric",
    month: format === "long" ? "long" : "numeric",
    day: "numeric",
  };
  return newDate.toLocaleDateString("fa-IR", options);
};
