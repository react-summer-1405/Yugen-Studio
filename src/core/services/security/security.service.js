import apiClient from "../../api/apiClient";

// doesnt work, api responds with error code 500 (INTERNAL_SERVER_ERROR)
export const updateSecuritySettings = ({
  twoStepAuth,
  recoveryEmail,
  telegramUsername,
}) => {
  return apiClient.put("/SharePanel/EditSecurity", {
    twoStepAuth,
    recoveryEmail,
    telegramUsername,
  });
};
