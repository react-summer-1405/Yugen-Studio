import { useSearchParams } from "react-router-dom";

export const useFilterParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const get = (key) => searchParams.get(key) ?? "";

  const has = (key) => searchParams.has(key);

  const set = ({ key, value }) => {
    setSearchParams(
      (prev) => {
        const urlFilter = new URLSearchParams(prev);
        if (value == "" || value == null || value == "all")
          urlFilter.delete(key);
        else urlFilter.set(key, value);

        urlFilter.set("PageNumber", "1");
        return urlFilter;
      },
      { replace: true }
    );
  };

  const setMany = (list) => {
    setSearchParams(
      (prev) => {
        const urlFilter = new URLSearchParams(prev);
        list.forEach(({ key, value }) => {
          if (value == "" || value == null || value == "all")
            urlFilter.delete(key);
          else urlFilter.set(key, value);
        });
        urlFilter.set("PageNumber", "1");
        return urlFilter;
      },
      { replace: true }
    );
  };

  return { searchParams, set, get, has, setMany };
};
