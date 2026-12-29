import emailjs from "@emailjs/browser";

import { contactConfig } from "../data/contact";

const serviceId =
  import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();

const templateId =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();

const publicKey =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();


export const isEmailConfigured = () => {
  return Boolean(
    serviceId &&
    templateId &&
    publicKey
  );
};


export const sendContactEmail = async (
  formData
) => {
  if (!isEmailConfigured()) {
    throw new Error(
      "Email service is not configured."
    );
  }

  const templateParams = {
    from_name: formData.name.trim(),

    from_email: formData.email.trim(),

    inquiry_type: formData.inquiryType,

    subject: formData.subject.trim(),

    message: formData.message.trim(),

    sent_at: new Intl.DateTimeFormat(
      "en-IN",
      {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      }
    ).format(new Date()),
  };

  const response = await emailjs.send(
    serviceId,
    templateId,
    templateParams,
    {
      publicKey,

      blockHeadless: true,

      limitRate: {
        id: "portfolio-contact-form",

        throttle:
          contactConfig.limits.cooldown,
      },
    }
  );

  return {
    success: true,

    status: response.status,

    message: response.text,
  };
};

export const getEmailErrorMessage = (
  error
) => {
  const status = Number(error?.status);

  if (
    error?.message ===
    "Email service is not configured."
  ) {
    return (
      "The contact form is temporarily unavailable. " +
      "Please contact me directly by email."
    );
  }

  if (
    typeof navigator !== "undefined" &&
    navigator.onLine === false
  ) {
    return (
      "You appear to be offline. " +
      "Please check your internet connection."
    );
  }

  switch (status) {
    case 429:
      return (
        "Too many requests. " +
        "Please wait before sending another message."
      );

    case 401:
    case 403:
      return (
        "The email service could not authorize this request. " +
        "Please contact me directly."
      );

    case 451:
      return (
        "This request was blocked by the email service."
      );

    case 400:
    case 404:
    case 422:
      return (
        "The email service could not process your message. " +
        "Please try contacting me directly."
      );

    default:
      return (
        "Unable to send your message right now. " +
        "Please try again later."
      );
  }
};
