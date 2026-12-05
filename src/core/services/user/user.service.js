import apiClient from "../../api/apiClient";

export const getUserDetails = () => {
  return apiClient.get(`/SharePanel/GetProfileInfo`);
};

export const updateUser = (values) => {
  const formData = new FormData();
  formData.append("id", values.id);
  formData.append("FName", values.fName);
  formData.append("LName", values.lName);
  formData.append("UserAbout", values.userAbout);
  formData.append("HomeAdderess", values.homeAdderess);
  formData.append("NationalCode", values.nationalCode);
  formData.append("Gender", values.gender);
  formData.append("PhoneNumber", values.phoneNumber);

  formData.append("BirthDay", new Date(values.birthDay).toISOString());
  return apiClient.put(`/SharePanel/UpdateProfileInfo`, formData);
};

export const updateUserLocation = (values) => {
  const formData = new FormData();
  formData.append("Latitude", values.Latitude);
  formData.append("Longitude", values.Longitude);

  formData.append("BirthDay", values.birthDay);

  return apiClient.put(`/SharePanel/UpdateProfileInfo`, formData);
};

export const updateUserLinks = (values) => {
  const formData = new FormData();
  formData.append("TelegramLink", values.telegramLink);
  formData.append("LinkdinProfile", values.linkdinProfile);

  formData.append("BirthDay", values.birthDay);

  return apiClient.put(`/SharePanel/UpdateProfileInfo`, formData);
};

export const addProfileImage = (value) => {
  const formData = new FormData();
  formData.append("formFile", value);
  return apiClient.post("/SharePanel/AddProfileImage", formData);
};

export const selectProfileImage = (value) => {
  const formData = new FormData();
  formData.append("ImageId", value);
  return apiClient.post("/SharePanel/SelectProfileImage", formData);
};

export const deleteProfileImage = (value) => {
  const formData = new FormData();
  formData.append("DeleteEntityId", value);

  return apiClient.delete("/SharePanel/DeleteProfileImage", {
    data: formData,
  });
};

export const getNotificationAlerts = () => {
  return apiClient.get("/v2/notification/alert/mineAll");
};

export const seeNotificationAlert = (id) => {
  return apiClient.patch(`/v2/notification/alert/see/${id}`);
};

export const getUserAccounts = () => {
  return apiClient.get("/v2/multiAccount/myAccounts");
};

export const getStudentPaymentList = (params) =>
  apiClient.get("/CoursePayment/StudentUserPayList", { params });

export const addAccount = (data) =>
  apiClient.post("/v2/multiAccount/addAccount", data);

export const activeAccount = (id) =>
  apiClient.patch(`/v2/multiAccount/activeAccount/${id}`);

export const removeAccount = (id) =>
  apiClient.patch(`/v2/multiAccount/removeAccount/${id}`);

export const getMyCoursesComments = () =>
  apiClient.get("/SharePanel/GetMyCoursesComments");

export const getMyNewsComments = () =>
  apiClient.get("/SharePanel/GetMyNewsComments");
