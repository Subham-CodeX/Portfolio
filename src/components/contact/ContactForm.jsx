import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Send,
  LoaderCircle,
  MessageSquare,
  CircleCheck,
  CircleAlert,
  ShieldCheck,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  inquiryTypes,
  contactConfig,
  initialContactForm,
} from "../../data/contact";

import {
  validateContactField,
  validateContactForm,
} from "../../utils/contactValidation";

import {
  sendContactEmail,
  getEmailErrorMessage,
  isEmailConfigured,
} from "../../services/emailService";

const { limits } = contactConfig;

const COOLDOWN_KEY =
  "portfolio_contact_last_sent";

const getStoredCooldown = () => {
  try {
    const lastSent = Number(
      localStorage.getItem(COOLDOWN_KEY)
    );

    return Math.min(
      limits.cooldown,
      Math.max(
        0,
        limits.cooldown -
          (Date.now() - lastSent)
      )
    );
  } catch {
    return 0;
  }
};


function FormField({
  label,
  name,
  error,
  required = false,
  children,
}) {
  return (
    <div className="contact-form-field">

      <label htmlFor={`contact-${name}`}>

        {label}

        {required && (
          <span className="contact-required">
            *
          </span>
        )}

      </label>

      {children}

      {error && (
        <p
          id={`contact-${name}-error`}
          className="contact-field-error"
        >

          <CircleAlert size={13} />

          {error}

        </p>
      )}

    </div>
  );
}


export default function ContactForm() {
  const [formData, setFormData] =
    useState(initialContactForm);

  const [errors, setErrors] =
    useState({});

  const [isSending, setIsSending] =
    useState(false);

  const [status, setStatus] =
    useState(null);

  const [cooldown, setCooldown] =
    useState(getStoredCooldown);

  const sendingRef = useRef(false);

  const formRef = useRef(null);

  const cooldownDeadline = useRef(0);

  const configured =
    isEmailConfigured();


  const cooldownActive = cooldown > 0;

  useEffect(() => {
    if (!cooldownActive) {
      return;
    }

    if (!cooldownDeadline.current) {
      cooldownDeadline.current =
        Date.now() + getStoredCooldown();
    }

    const timer = setInterval(() => {
      const remaining = Math.max(
        0,
        cooldownDeadline.current - Date.now()
      );

      setCooldown(remaining);

      if (remaining === 0) {
        cooldownDeadline.current = 0;
      }
    }, 250);

    return () => clearInterval(timer);
  }, [cooldownActive]);


  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,

        [name]: validateContactField(
          name,
          value
        ),
      }));
    }

    if (status) {
      setStatus(null);
    }
  };


  const handleBlur = (event) => {
    const { name, value } = event.target;

    setErrors((previous) => ({
      ...previous,

      [name]: validateContactField(
        name,
        value
      ),
    }));
  };


  const getFieldProps = (name) => ({
    id: `contact-${name}`,

    name,

    value: formData[name],

    onChange: handleChange,

    onBlur: handleBlur,

    "aria-invalid": Boolean(
      errors[name]
    ),

    "aria-describedby": errors[name]
      ? `contact-${name}-error`
      : undefined,

    className: `contact-input ${
      errors[name]
        ? "contact-input-error"
        : ""
    }`,
  });


  const handleSubmit = async (event) => {
    event.preventDefault();

    if (sendingRef.current) {
      return;
    }

    if (!configured) {
      toast.error(
        "Contact form is not configured."
      );

      return;
    }

    if (cooldown > 0) {
      toast.error(
        "Please wait before sending another message."
      );

      return;
    }

    setStatus(null);

    // Honeypot spam detection

    if (formData.website.trim()) {
      setStatus({
        type: "error",
        message:
          "Your request could not be submitted.",
      });

      return;
    }


    const validation =
      validateContactForm(formData);

    setErrors(validation.errors);

    if (!validation.isValid) {
      const firstInvalidField =
        Object.keys(validation.errors)[0];

      formRef.current
        ?.querySelector(
          `[name="${firstInvalidField}"]`
        )
        ?.focus();

      toast.error(
        "Please correct the highlighted fields."
      );

      return;
    }

    sendingRef.current = true;

    setIsSending(true);

    try {
      await sendContactEmail(formData);

      const successMessage =
        "Thank you for reaching out! Your message has been submitted successfully.";

      setStatus({
        type: "success",
        message: successMessage,
      });

      toast.success(
        "Message sent successfully!"
      );

      setFormData({
        ...initialContactForm,
      });

      setErrors({});

      const sentAt = Date.now();

      cooldownDeadline.current =
        sentAt + limits.cooldown;

      setCooldown(limits.cooldown);

      try {
        localStorage.setItem(
          COOLDOWN_KEY,
          String(sentAt)
        );
      } catch {
        // In-memory cooldown remains active.
      }
    } catch (error) {
      const message =
        getEmailErrorMessage(error);

      setStatus({
        type: "error",
        message,
      });

      toast.error(message);

      if (import.meta.env.DEV) {
        console.error(
          "[ContactForm] EmailJS request failed:",
          error
        );
      }
    } finally {
      sendingRef.current = false;

      setIsSending(false);
    }
  };

  const cooldownSeconds = Math.ceil(
    cooldown / 1000
  );

  const messageLength =
    formData.message.length;

  return (
    <section className="contact-form-card">

      <div className="contact-form-heading">

        <div className="contact-form-icon">

          <MessageSquare
            size={27}
            strokeWidth={1.6}
          />

        </div>

        <div>

          <h2>Send a Message</h2>

          <p>
            Fill out the form below and
            let's start a conversation.
          </p>

        </div>

      </div>


      {!configured && (
        <div
          className="contact-feedback contact-feedback-error"
          role="alert"
        >

          <CircleAlert size={22} />

          <div>

            <strong>
              Contact form unavailable
            </strong>

            <p>
              Please contact me directly
              using my email address.
            </p>

          </div>

        </div>
      )}


      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="contact-form"
        noValidate
        aria-busy={isSending}
      >

        <fieldset
          disabled={isSending}
          className="contact-fieldset"
        >


          <div className="contact-form-row">

            <FormField
              label="Full Name"
              name="name"
              error={errors.name}
              required
            >

              <input
                {...getFieldProps("name")}
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                maxLength={limits.nameMax}
                required
              />

            </FormField>

            <FormField
              label="Email Address"
              name="email"
              error={errors.email}
              required
            >

              <input
                {...getFieldProps("email")}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                maxLength={limits.emailMax}
                required
              />

            </FormField>

          </div>


          <FormField
            label="Inquiry Type"
            name="inquiryType"
            error={errors.inquiryType}
            required
          >

            <select
              {...getFieldProps("inquiryType")}
              required
            >

              {inquiryTypes.map((type) => (
                <option
                  key={type.value}
                  value={type.value}
                >

                  {type.label}

                </option>
              ))}

            </select>

          </FormField>


          <FormField
            label="Subject"
            name="subject"
            error={errors.subject}
            required
          >

            <input
              {...getFieldProps("subject")}
              type="text"
              placeholder="What would you like to discuss?"
              maxLength={limits.subjectMax}
              required
            />

          </FormField>


          <FormField
            label="Message"
            name="message"
            error={errors.message}
            required
          >

            <textarea
              {...getFieldProps("message")}
              rows={6}
              placeholder="Tell me about your idea, opportunity or project..."
              maxLength={limits.messageMax}
              required
            />

            <div className="contact-character-counter">

              <span>
                Minimum {limits.messageMin}
                {" "}characters
              </span>

              <span
                className={
                  messageLength >=
                  limits.messageMax
                    ? "contact-counter-limit"
                    : ""
                }
              >

                {messageLength}
                {" / "}
                {limits.messageMax}

              </span>

            </div>

          </FormField>


          <div
            className="contact-honeypot"
            aria-hidden="true"
          >

            <label htmlFor="contact-website">

              Leave this field empty

            </label>

            <input
              id="contact-website"
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />

          </div>

        </fieldset>


        {status && (
          <div
            className={`contact-feedback ${
              status.type === "success"
                ? "contact-feedback-success"
                : "contact-feedback-error"
            }`}
            role={
              status.type === "error"
                ? "alert"
                : "status"
            }
          >

            {status.type === "success" ? (
              <CircleCheck size={24} />
            ) : (
              <CircleAlert size={24} />
            )}

            <div>

              <strong>

                {status.type === "success"
                  ? "Message Submitted!"
                  : "Unable to Send Message"}

              </strong>

              <p>{status.message}</p>

            </div>

          </div>
        )}


        <button
          type="submit"
          disabled={
            isSending ||
            cooldown > 0 ||
            !configured
          }
          className="contact-submit-button"
        >

          {isSending ? (
            <>

              <LoaderCircle
                size={20}
                className="animate-spin"
              />

              Sending Message...

            </>
          ) : cooldown > 0 ? (
            <>

              Send again in {cooldownSeconds}s

            </>
          ) : (
            <>

              <Send size={19} />

              Send Message

            </>
          )}

        </button>


        <div className="contact-privacy-note">

          <ShieldCheck size={16} />

          <p>
            Your contact information and message
            will be processed through EmailJS
            to deliver your inquiry.
          </p>

        </div>

      </form>

    </section>
  );
}
