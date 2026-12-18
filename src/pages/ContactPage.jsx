
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactPage() {
  const form = useRef(null);

  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    setStatus("sending");
    setErrorMessage("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("success");
      form.current.reset();

    } catch (error) {
      console.error("Email sending failed:", error);
      setStatus("error");
      setErrorMessage(
        error?.text || "Unable to send message. Please try again."
      );
    }
  };

  return (
    <div className="contact-page">
      <div className="page-label">// Get In Touch</div>

      <h1 className="page-title">
        Contact<br />Us
      </h1>

      <p className="page-sub">
        Have questions, feedback, or partnership enquiries?
        We'd love to hear from you.
      </p>

      <div className="contact-grid">

        {/* Contact Information */}
        <div className="contact-info-card">
          <h3
            style={{
              fontSize: "17px",
              fontWeight: 700,
              marginBottom: "28px"
            }}
          >
            Reach Out
          </h3>

          {[
            {
              icon: "📧",
              label: "Email",
              value: "ankit281004kumar@gmail.com",
              href: "mailto:ankit281004kumar@gmail.com"
            },
            {
              icon: "⚡",
              label: "Powered by",
              value: "Sightengine API"
            }
          ].map((item) => (
            <div className="contact-item" key={item.label}>
              <div className="contact-item-icon">
                {item.icon}
              </div>

              <div>
                <div className="contact-item-label">
                  {item.label}
                </div>

                {item.href ? (
                  <a
                    className="contact-item-value"
                    href={item.href}
                  >
                    {item.value}
                  </a>
                ) : (
                  <div className="contact-item-value">
                    {item.value}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="contact-form-card">

          {status === "success" ? (
            <div style={{
              textAlign: "center",
              padding: "40px 0"
            }}>
              <div style={{
                fontSize: "48px",
                marginBottom: "16px"
              }}>
                ✅
              </div>

              <div style={{
                fontSize: "22px",
                fontWeight: 700,
                marginBottom: "8px"
              }}>
                Message Sent!
              </div>

              <div style={{
                fontSize: "13px",
                color: "var(--muted)"
              }}>
                Thank you! Your message has been
                successfully delivered.
              </div>

              <button
                type="button"
                className="form-submit"
                style={{ marginTop: "20px" }}
                onClick={() => setStatus("idle")}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form ref={form} onSubmit={submit}>

              <h3 style={{
                fontSize: "17px",
                fontWeight: 700,
                marginBottom: "24px"
              }}>
                Send a Message
              </h3>

              <div className="form-group">
                <label className="form-label">
                  Your Name
                </label>

                <input
                  className="form-input"
                  type="text"
                  name="user_name"
                  placeholder="John Doe"
                  required
                  disabled={status === "sending"}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Email Address
                </label>

                <input
                  className="form-input"
                  type="email"
                  name="user_email"
                  placeholder="john@example.com"
                  required
                  disabled={status === "sending"}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Message
                </label>

                <textarea
                  className="form-input form-textarea"
                  name="message"
                  placeholder="Tell us what's on your mind..."
                  required
                  disabled={status === "sending"}
                />
              </div>

              {status === "error" && (
                <p style={{
                  color: "#ff5555",
                  fontSize: "13px",
                  marginBottom: "15px"
                }}>
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                className="form-submit"
                disabled={status === "sending"}
              >
                {status === "sending"
                  ? "Sending..."
                  : "Send Message →"}
              </button>

            </form>
          )}
        </div>
      </div>
    </div>
  );
}

