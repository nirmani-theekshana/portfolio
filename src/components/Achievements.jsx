import { achievements } from "../data/data";

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="container">
        <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: "12px", fontSize: "0.9rem", letterSpacing: "1px" }}>
          RECOGNITION
        </p>
        <h2 className="section-title">Achievements <span>& Awards</span></h2>
        <p className="section-sub">Competitions and events I've participated in</p>

        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px",
        }}>
          {achievements.map((a, i) => (
            <div key={i} style={{
              background: a.highlight ? "rgba(124,106,247,0.1)" : "var(--card)",
              border: `1px solid ${a.highlight ? "rgba(124,106,247,0.4)" : "var(--border)"}`,
              borderRadius: "var(--radius)", padding: "24px",
              position: "relative", overflow: "hidden",
            }}>
              {a.highlight && (
                <span style={{
                  position: "absolute", top: "16px", right: "16px",
                  fontSize: "1.2rem",
                }}>🏆</span>
              )}
              <p style={{ color: "var(--muted)", fontSize: "0.78rem", marginBottom: "8px" }}>{a.year}</p>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.05rem", marginBottom: "6px" }}>
                {a.title}
              </h3>
              <p style={{
                color: a.highlight ? "var(--primary-light)" : "var(--primary)",
                fontSize: "0.85rem", fontWeight: 600, marginBottom: "8px",
              }}>{a.role}</p>
              <p style={{ color: "var(--muted)", fontSize: "0.82rem" }}>{a.org}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}