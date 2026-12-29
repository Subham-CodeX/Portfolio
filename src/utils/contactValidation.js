import {
  contactConfig,
  inquiryTypes,
} from "../data/contact";

const { limits } = contactConfig;

const emailPattern =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


export const validateContactField = (
  field,
  value
) => {
  const text = String(value || "").trim();

  switch (field) {
    case "name":
      if (!text) {
        return "Please enter your name.";
      }

      if (text.length < limits.nameMin) {
        return "Name must contain at least 2 characters.";
      }

      if (text.length > limits.nameMax) {
        return "Name is too long.";
      }

      return "";

    case "email":
      if (!text) {
        return "Please enter your email address.";
      }

      if (
        text.length > limits.emailMax ||
        !emailPattern.test(text)
      ) {
        return "Please enter a valid email address.";
      }

      return "";

    case "inquiryType":
      if (
        !inquiryTypes.some(
          (item) => item.value === text
        )
      ) {
        return "Please select a valid inquiry type.";
      }

      return "";

    case "subject":
      if (!text) {
        return "Please enter a subject.";
      }

      if (text.length < limits.subjectMin) {
        return "Subject must contain at least 5 characters.";
      }

      if (text.length > limits.subjectMax) {
        return "Subject is too long.";
      }

      return "";

    case "message":
      if (!text) {
        return "Please enter your message.";
      }

      if (text.length < limits.messageMin) {
        return (
          `Message must contain at least ` +
          `${limits.messageMin} characters.`
        );
      }

      if (text.length > limits.messageMax) {
        return (
          `Message cannot exceed ` +
          `${limits.messageMax} characters.`
        );
      }

      return "";

    default:
      return "";
  }
};


export const validateContactForm = (
  formData
) => {
  const errors = {};

  const fields = [
    "name",
    "email",
    "inquiryType",
    "subject",
    "message",
  ];

  fields.forEach((field) => {
    const error = validateContactField(
      field,
      formData[field]
    );

    if (error) {
      errors[field] = error;
    }
  });

  return {
    isValid:
      Object.keys(errors).length === 0,

    errors,
  };
};
