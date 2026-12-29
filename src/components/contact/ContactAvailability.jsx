import {
  BriefcaseBusiness,
  Clock,
  MessageCircle,
} from "lucide-react";

import { profile } from "../../data/profile";

import {
  contactConfig,
} from "../../data/contact";

export default function ContactAvailability() {
  const available =
    profile.availableForWork === true;

  return (
    <section className="contact-availability">

      <div className="contact-availability-header">

        <div className="contact-availability-icon">

          <BriefcaseBusiness
            size={27}
            strokeWidth={1.5}
          />

        </div>

        <div>

          <div className="contact-availability-status">

            <span
              className={`contact-status-dot ${
                available
                  ? "contact-status-available"
                  : ""
              }`}
            />

            {available
              ? "Available for opportunities"
              : "Let's stay connected"}

          </div>

          <h2>
            Let's Build Something Meaningful
          </h2>

        </div>

      </div>

      <p>
        {contactConfig.availabilityDescription}
      </p>

      <div className="contact-availability-details">

        <div>

          <Clock size={19} />

          <span>
            {contactConfig.responseDescription}
          </span>

        </div>

        <div>

          <MessageCircle size={19} />

          <span>
            Email is my preferred contact method.
          </span>

        </div>

      </div>

    </section>
  );
}
