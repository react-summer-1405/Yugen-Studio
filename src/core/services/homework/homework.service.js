import apiClient from "@/core/api/apiClient";

export const getMyHomeworks = () =>
  apiClient.get("/Session/StudentHomeworkList");

export const addCourseUserHomework = (data) =>
  apiClient.post("/Session/AddCourseUserHomeWork", data);

export const addExerciseFile = ({ submissionId, files }) => {
  const formData = new FormData();

  formData.append("CouresUserHomeWorkId", submissionId);
  formData.append("RootPath", "homework");

  files.forEach((file) => {
    formData.append("ExersiceFiles", file);
  });

  return apiClient.post("/Session/AddExerciseFile", formData);
};

export const submitHomework = async ({ homework, files }) => {
  const { data } = await addCourseUserHomework({
    hwid: homework.homeWorkId,
    cstudentId: homework.courseStudentId,
  });

  if (!data.success || !data.id) {
    throw new Error(data.message);
  }

  return addExerciseFile({
    submissionId: data.id,
    files,
  });
};

export const deleteExerciseFile = (exerciseFileId) =>
  apiClient.delete("/Session/DeleteExserciseFile", {
    data: { exerciseFileId },
  });
