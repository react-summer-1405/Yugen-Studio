import { API_BASE_URL } from "@/core/api/apiClient";

export const setCardImageUrl = (image) => {
  const placeholderImage =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5vGFU8ixjTgI56u9iTWw6BGlVje8rnj15_Nj4DML7Sg&s=10";
  if (!image || typeof image !== "string" || !image.trim()) {
    return placeholderImage;
  } else {
    try {
      const url = new URL(image);
      const imageUrl = url.pathname;
      const apiBaseUrl = API_BASE_URL.slice(0, -1);
      return `${apiBaseUrl}${imageUrl}`;
    } catch {
      return placeholderImage;
    }
  }
};
