import { useState } from "react";
import { Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import emailjs from "emailjs-com";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [submitting, setSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState("");

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "";
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "";
  const userId = import.meta.env.VITE_EMAILJS_USER_ID || "";
  const isEmailConfigured = Boolean(serviceId && templateId && userId);

  const handleCopy = (label, value) => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(value).then(() => {
      setCopiedField(label);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === label ? "" : prev));
      }, 1800);
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type === "error") {
      setStatus({ type: "idle", text: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) firstInvalid.focus();
      setStatus({
        type: "error",
        text: "Please complete your name, a valid email address, and your message before sending.",
      });
      return;
    }

    if (!isEmailConfigured) {
      setStatus({
        type: "error",
        text: "Nothing was sent: EmailJS credentials are not configured yet. Write directly to satyategar25@gmail.com or call +62 822-4106-5326.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", text: "Sending your message…" });

    emailjs.sendForm(serviceId, templateId, form, userId).then(
      () => {
        setSubmitting(false);
        setFormData({ name: "", email: "", message: "" });
        setStatus({
          type: "ok",
          text: "Your message was delivered. I will respond via email.",
        });
      },
      () => {
        setSubmitting(false);
        setStatus({
          type: "error",
          text: "The message could not be delivered. Please try again or email satyategar25@gmail.com directly.",
        });
      },
    );
  };

  return (
    <section
      id="contact"
      className="section section--compact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="contact-heading" className="section-head__title">
            Contact and inquiries
          </h2>
          <p className="section-head__lead">
            Have a software build, data project, or institutional training batch
            in mind? Reach out directly by email, phone, or the inquiry sheet
            below.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-channels">
            <dl className="channel-list" data-reveal="left">
              <div className="channel-card">
                <div className="channel-card__meta">
                  <dt>
                    <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>Phone &amp; WhatsApp</span>
                  </dt>
                  <dd className="channel-list__mono">
                    <a href="tel:+6282241065326">+62 822-4106-5326</a>
                  </dd>
                </div>
                <button
                  type="button"
                  className="copy-chip"
                  onClick={() => handleCopy("phone", "+6282241065326")}
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check size={14} strokeWidth={2} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="channel-card">
                <div className="channel-card__meta">
                  <dt>
                    <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>Email</span>
                  </dt>
                  <dd>
                    <a href="mailto:satyategar25@gmail.com">
                      satyategar25@gmail.com
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  className="copy-chip"
                  onClick={() => handleCopy("email", "satyategar25@gmail.com")}
                  aria-label="Copy email address"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check size={14} strokeWidth={2} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="channel-card">
                <div className="channel-card__meta">
                  <dt>
                    <MapPin size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>Base</span>
                  </dt>
                  <dd>Purworejo, Central Java</dd>
                </div>
              </div>
            </dl>

            <iframe
              title="Map showing Purworejo, Central Java"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126529.3332402123!2d109.93290364335938!3d-7.712069299999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7ae2a4661a3555%3A0x3027a76e352bab0!2sPurworejo%2C%20Purworejo%20Regency%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1678886666666"
              className="contact-map"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <form
            className="contact-form"
            data-reveal="right"
            onSubmit={handleSubmit}
            data-endpoint={isEmailConfigured ? "emailjs" : ""}
            noValidate
          >
            <div className="field">
              <label htmlFor="contact-name" className="field__label">
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                disabled={submitting}
                required
                className="field__control"
              />
            </div>

            <div className="field">
              <label htmlFor="contact-email" className="field__label">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="name@institution.go.id"
                value={formData.email}
                onChange={handleChange}
                disabled={submitting}
                required
                className="field__control"
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message" className="field__label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Project scope, training topic, or preferred dates"
                value={formData.message}
                onChange={handleChange}
                disabled={submitting}
                required
                className="field__control"
              />
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn--primary"
                disabled={submitting}
                aria-busy={submitting ? "true" : undefined}
              >
                {submitting ? "Sending…" : "Send Message"}
              </button>
              <a
                href="mailto:satyategar25@gmail.com"
                className="btn btn--quiet"
              >
                Email directly
              </a>
            </div>

            <p
              className={`form-status${
                status.type === "error"
                  ? " form-status--error"
                  : status.type === "ok"
                    ? " form-status--ok"
                    : ""
              }`}
              role="status"
              aria-live="polite"
            >
              {status.text}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
