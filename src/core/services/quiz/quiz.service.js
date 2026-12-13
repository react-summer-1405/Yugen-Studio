import mockApiClient from "../../api/mockApiClient";

export const getQuestions = () => {
  return mockApiClient.get("/questions");
};
