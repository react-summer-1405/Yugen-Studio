import apiClient from "@/core/api/apiClient";

export const coursePaymentStepOne = (reserveId) => {
  return apiClient.patch(
    `/NewVersion/CoursePayment/StepOneToPay/${reserveId}`,
    {
      callbackUrl: `${window.location.origin}/student/payment/callback/${reserveId}`,
    },
  );
};

export const coursePaymentStepTwo = ({reserveId, authority}) => {
  return apiClient.patch(
    `/NewVersion/CoursePayment/StepTwoToPay/${reserveId}`,
    {
      Authority: authority,
    },
  );
};



