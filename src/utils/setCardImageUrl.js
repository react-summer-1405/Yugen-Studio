import { API_BASE_URL } from "@/core/api/apiClient";

export const setCardImageUrl = (image) => {
  const fallback =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5vGFU8ixjTgI56u9iTWw6BGlVje8rnj15_Nj4DML7Sg&s=10";

  if (!image) return fallback;

  try {
    const url = new URL(image);
    const imageUrl = url.pathname;
    const apiBaseUrl = API_BASE_URL.replace(/\/$/, "");

    return `${apiBaseUrl}${imageUrl}`;
  } catch {
    return fallback;
  }
};
