import { useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

const handleSubmit = (e) => {
  e.preventDefault();
  emailjs.send(
    "service_5hpbtfd",
    "template_7082024",
    { from_name: form.name, from_email: form.email, message: form.message },
    "iapl44vFfxgdPA4fH"
  ).then(() => setSent(true));
};

  return (
    <section id="contact">
      <div className="container">
        <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: "12px", fontSize: "0.9rem", letterSpacing: "1px" }}>
          LET'S CONNECT
        </p>
        <h2 className="section-title">Get In <span>Touch</span></h2>
        <p className="section-sub">Open to internship opportunities and collaborations</p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px" }}>
          <div>
            <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "40px" }}>
              I'm currently seeking software engineering, UI/UX design, or frontend development
              internships. Feel free to reach out if you'd like to work together or have any opportunities!
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                { icon: <FiMail />, label: "Email", value: "theekshananirmani2000@gmail.com", href: "mailto:theekshananirmani2000@gmail.com" },
                { icon: <FiLinkedin />, label: "LinkedIn", value: "nirmani-theekshana", href: "https://linkedin.com/in/nirmani-theekshana" },
                { icon: <FiGithub />, label: "GitHub", value: "Theekshana-indrajith", href: "https://github.com/Theekshana-indrajith" },
              ].map((c, i) => (
                <a key={i} href={c.href} target="_blank" rel="noreferrer" style={{
                  display: "flex", alignItems: "center", gap: "16px",
                  textDecoration: "none", color: "var(--text)",
                  background: "var(--card)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius)", padding: "16px 20px",
                  transition: "border-color 0.2s",
                }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--primary)"}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}
                >
                  <span style={{ color: "var(--primary)", fontSize: "1.1rem" }}>{c.icon}</span>
                  <div>
                    <p style={{ fontSize: "0.78rem", color: "var(--muted)", marginBottom: "2px" }}>{c.label}</p>
                    <p style={{ fontSize: "0.9rem", fontWeight: 500 }}>{c.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {["name", "email"].map((field) => (
              <div key={field}>
                <label style={{ display: "block", fontSize: "0.85rem", color: "var(--muted)", marginBottom: "8px", textTransform: "capitalize" }}>
                  {field}
                </label>
                <input
                  type={field === "email" ? "email" : "text"}
                  required
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  style={{
                    width: "100%", background: "var(--card)",
                    border: "1px solid var(--border)", borderRadius: "10px",
                    padding: "12px 16px", color: "var(--text)",
                    fontFamily: "DM Sans, sans-serif", fontSize: "0.9rem",
                    outline: "none",
                  }}
                />
              </div>
            ))}
            <div>
              <label style={{ display: "block", fontSize: "0.85rem", color: "var(--muted)", marginBottom: "8px" }}>Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                style={{
                  width: "100%", background: "var(--card)",
                  border: "1px solid var(--border)", borderRadius: "10px",
                  padding: "12px 16px", color: "var(--text)",
                  fontFamily: "DM Sans, sans-serif", fontSize: "0.9rem",
                  resize: "vertical", outline: "none",
                }}
              />
            </div>
            {sent ? (
              <p style={{ color: "#4caf82", fontWeight: 600 }}>✓ Message sent! I'll get back to you soon.</p>
            ) : (
              <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>
                <FiSend /> Send Message
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}