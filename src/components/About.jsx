export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: "80px", alignItems: "center",
        }}>
          <div>
            <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: "12px", fontSize: "0.9rem", letterSpacing: "1px" }}>
              WHO I AM
            </p>
            <h2 className="section-title">About <span>Me</span></h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "20px" }}>
              I'm a highly motivated third-year IT undergraduate at the University of Moratuwa,
              seeking a software engineering internship. I have strong interest in software development,
              problem solving, and learning new technologies.
            </p>
            <p style={{ color: "var(--muted)", lineHeight: 1.9 }}>
              I'm passionate about creating meaningful digital experiences — from designing clean and
              intuitive UIs in Figma to building functional full-stack web applications. I love working
              in teams and contributing to real-world projects.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {[
              { label: "University", value: "University of Moratuwa", sub: "BSc (Hons) Information Technology · 2023 – Present" },
              { label: "School", value: "R/Gamini Central College", sub: "GCE A/L 2021 · Bio Science Stream" },
              { label: "A/L Results", value: "Chemistry A, Physics B, Biology B", sub: "2021" },
            ].map((item, i) => (
              <div key={i} style={{
                background: "var(--card)", border: "1px solid var(--border)",
                borderRadius: "var(--radius)", padding: "20px 24px",
              }}>
                <p style={{ color: "var(--muted)", fontSize: "0.78rem", letterSpacing: "1px", marginBottom: "6px" }}>
                  {item.label.toUpperCase()}
                </p>
                <p style={{ fontWeight: 600, fontFamily: "Syne, sans-serif", marginBottom: "4px" }}>{item.value}</p>
                <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}