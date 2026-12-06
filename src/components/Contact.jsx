import { useRef, useState } from "react";
import { FiAlertCircle, FiCheckCircle, FiInfo } from "react-icons/fi";
import { siteConfig } from "../data/siteConfig.js";
import { isValidUrl } from "../utils/url.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY = { name: "", email: "", subject: "", message: "" };

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Please enter your full name.";
  else if (name.length > 100) errors.name = "Please keep your name under 100 characters.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Enter a valid email address, like name@example.com.";

  if (!subject) errors.subject = "Please add a subject.";
  else if (subject.length > 150) errors.subject = "Please keep the subject under 150 characters.";

  if (!message) errors.message = "Please write a message.";
  else if (message.length < 10) errors.message = "Please add a little more detail (at least 10 characters).";
  else if (message.length > 5000) errors.message = "Please keep your message under 5,000 characters.";

  return errors;
}

function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error | unconfigured
  const [feedback, setFeedback] = useState("");
  const sendingRef = useRef(false);
  const honeypotRef = useRef(null);

  const endpointReady = isValidUrl(siteConfig.formEndpoint);
  const errors = validate(values);
  const showError = (key) => (touched[key] ? errors[key] : undefined);
  const sending = status === "sending";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (status === "success" || status === "error") setStatus("idle");
  };
  const handleBlur = (event) => setTouched((current) => ({ ...current, [event.target.name]: true }));

  async function handleSubmit(event) {
    event.preventDefault();
    if (sendingRef.current) return; // blocks accidental double submits

    setTouched({ name: true, email: true, subject: true, message: true });
    const keys = Object.keys(errors);
    if (keys.length > 0) {
      document.getElementById(`contact-${keys[0]}`)?.focus();
      return;
    }

    // Honeypot: real visitors never see or fill this field. Bots often do.
    if (honeypotRef.current && honeypotRef.current.value) {
      setStatus("success");
      setValues(EMPTY);
      setTouched({});
      return;
    }

    // Never pretend a message was delivered when no form service is connected.
    if (!endpointReady) {
      setStatus("unconfigured");
      return;
    }

    sendingRef.current = true;
    setStatus("sending");
    try {
      const response = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (response.ok) {
        setStatus("success");
        setValues(EMPTY);
        setTouched({});
      } else {
        let detail = "";
        try {
          const data = await response.json();
          detail = Array.isArray(data.errors) ? data.errors.map((e) => e.message).join(" ") : "";
        } catch {
          /* response had no JSON body */
        }
        setFeedback(detail || "The message could not be sent. Please try again in a moment.");
        setStatus("error");
      }
    } catch {
      setFeedback("Could not reach the server. Check your internet connection and try again.");
      setStatus("error");
    } finally {
      sendingRef.current = false;
    }
  }

  return (
    <section id="contact" className="section section--soft" aria-labelledby="contact-title">
      <div className="container container--narrow">
        <h2 id="contact-title" className="section__title">
          Let's work together.
        </h2>
        <p className="section__lead">
          Have a project in mind or want to work together? Send me a message. I'd love to hear from you.
        </p>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          {!endpointReady && import.meta.env.DEV && (
            <div className="notice notice--info" role="note">
              <FiInfo size={18} aria-hidden="true" />
              <p>
                Developer note: the form is not connected yet. Add your Formspree URL as
                VITE_FORMSPREE_ENDPOINT in a .env file (see the README).
              </p>
            </div>
          )}

          <div className="form-row">
            <Field id="contact-name" label="Full name" error={showError("name")}>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={100}
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(showError("name"))}
                aria-describedby={showError("name") ? "contact-name-error" : undefined}
                required
              />
            </Field>
            <Field id="contact-email" label="Email address" error={showError("email")}>
              <input
                id="contact-email"
                name="email"
                placeholder="Your@gmail.com"
                type="email"
                autoComplete="email"
                maxLength={254}
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(showError("email"))}
                aria-describedby={showError("email") ? "contact-email-error" : undefined}
                required
              />
            </Field>
          </div>

          <Field id="contact-subject" label="Subject" error={showError("subject")}>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              maxLength={150}
              value={values.subject}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(showError("subject"))}
              aria-describedby={showError("subject") ? "contact-subject-error" : undefined}
              required
            />
          </Field>

          <Field id="contact-message" label="Message" error={showError("message")}>
            <textarea
              id="contact-message"
              name="message"
              placeholder="what's on your mind?"
              rows={6}
              maxLength={5000}
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(showError("message"))}
              aria-describedby={showError("message") ? "contact-message-error" : undefined}
              required
            />
          </Field>

          {/* Honeypot spam trap: hidden from people and screen readers */}
          <div className="hp" aria-hidden="true">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input id="contact-website" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" ref={honeypotRef} />
          </div>

          <button type="submit" className="btn btn--primary" disabled={sending}>
            {sending ? (
              <>
                <span className="spinner" aria-hidden="true" /> Sending...
              </>
            ) : (
              "Send Message"
            )}
          </button>

          <div aria-live="polite">
            {status === "success" && (
              <div className="notice notice--success" role="status">
                <FiCheckCircle size={18} aria-hidden="true" />
                <p>Message sent. Thank you for reaching out. I'll reply as soon as I can.</p>
              </div>
            )}
            {status === "error" && (
              <div className="notice notice--error" role="alert">
                <FiAlertCircle size={18} aria-hidden="true" />
                <p>{feedback}</p>
              </div>
            )}
            {status === "unconfigured" && (
              <div className="notice notice--info" role="alert">
                <FiInfo size={18} aria-hidden="true" />
                <p>
                  The contact form isn't connected yet, so this message was not sent. Please try again later or reach
                  out through one of my profiles.
                </p>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
