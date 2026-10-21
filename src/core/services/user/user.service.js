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
  console.log(formData)
  return apiClient.put(`/SharePanel/UpdateProfileInfo`, formData);
};

export const updateUserLocation = (values) => {

  // in ride , bayad ok beshe , ehtemalan bayad data ha ro h, redux save koni , nmd deg

  const formData = new FormData();
  formData.append("Latitude", values.Latitude);
  formData.append("Longitude", values.Longitude);

  return apiClient.put(`/SharePanel/UpdateProfileInfo`, formData);
};