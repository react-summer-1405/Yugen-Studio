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

  if (values.birthDay) {
    formData.append("BirthDay", new Date(values.birthDay).toISOString());
  }
  console.log(formData);
  return apiClient.put(`/SharePanel/UpdateProfileInfo`, formData);
};

export const updateUserLocation = (values) => {
  const formData = new FormData();
  formData.append("Latitude", values.Latitude);
  formData.append("Longitude", values.Longitude);
  if (values.birthDay) {
    formData.append("BirthDay", values.birthDay);
  }

  return apiClient.put(`/SharePanel/UpdateProfileInfo`, formData);
};

export const updateUserLinks = (values) => {
  const formData = new FormData();
  formData.append("TelegramLink", values.telegramLink);
  formData.append("LinkdinProfile", values.linkdinProfile);
  if (values.birthDay) {
    formData.append("BirthDay", values.birthDay);
  }

  return apiClient.put(`/SharePanel/UpdateProfileInfo`, formData);
};
