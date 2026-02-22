import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden",
    }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", top: "20%", left: "60%",
        width: "500px", height: "500px",
        background: "radial-gradient(circle, rgba(124,106,247,0.15) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />

      <div className="container">
        <div style={{ maxWidth: "700px" }}>
          <span className="tag" style={{ marginBottom: "24px", display: "inline-block" }}>
            Open to Internships 🎯
          </span>
          <h1 style={{
            fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 800,
            lineHeight: 1.05, letterSpacing: "-2px", marginBottom: "24px",
          }}>
            Theekshana<br />
            <span style={{ color: "var(--primary)" }}>Nirmani</span>
          </h1>
          <p style={{
            fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "var(--muted)",
            maxWidth: "540px", marginBottom: "40px", lineHeight: 1.8,
          }}>
            IT Undergraduate at University of Moratuwa. Passionate about
            <strong style={{ color: "var(--text)" }}> UI/UX Design</strong>,
            <strong style={{ color: "var(--text)" }}> Frontend Development</strong>, and
            <strong style={{ color: "var(--text)" }}> Software Engineering</strong>.
          </p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "48px" }}>
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </div>

          <div style={{ display: "flex", gap: "24px" }}>
            {[
              { icon: <FiGithub size={20} />, href: "https://github.com/Theekshana-indrajith" },
              { icon: <FiLinkedin size={20} />, href: "https://linkedin.com/in/nirmani-theekshana" },
              { icon: <FiMail size={20} />, href: "mailto:theekshananirmani2000@gmail.com" },
            ].map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noreferrer" style={{
                color: "var(--muted)", transition: "color 0.2s",
              }}
                onMouseEnter={(e) => e.target.style.color = "var(--primary-light)"}
                onMouseLeave={(e) => e.target.style.color = "var(--muted)"}
              >{s.icon}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}