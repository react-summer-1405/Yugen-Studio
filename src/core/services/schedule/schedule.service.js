import apiClient from "@/core/api/apiClient";

export const getMySchedules = () => {
  return apiClient.get("/Schedual/GetMine");
};

export const getSessionDetails = (sessionId) =>
  apiClient.get("/Session/SessionDetail", {
    params: {
      SessionId: sessionId,
    },
  });
