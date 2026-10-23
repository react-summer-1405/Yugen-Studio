export const filterByQueryAndDate = ({
  queryUrl,
  queryObject,
  startDateUrl,
  endDateUrl,
  startObject,
  endObject,
}) => {
  const start = new Date(startObject);
  const end = new Date(endObject);
  const title = queryObject.toLocaleLowerCase().trim();

  const matchQuery =
    !queryUrl || title.includes(queryUrl.toLocaleLowerCase().trim());

  const matchStart = !startDateUrl || start >= new Date(startDateUrl);
  const matchEnd = !endDateUrl || end <= new Date(endDateUrl);

  return matchQuery && matchStart && matchEnd;
};
