import { skills } from "../data/data";

export default function Skills() {
  return (
    <section id="skills" style={{ background: "var(--surface)" }}>
      <div className="container">
        <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: "12px", fontSize: "0.9rem", letterSpacing: "1px" }}>
          WHAT I KNOW
        </p>
        <h2 className="section-title">Technical <span>Skills</span></h2>
        <p className="section-sub">Technologies and tools I work with</p>

        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} style={{
              background: "var(--card)", border: "1px solid var(--border)",
              borderRadius: "var(--radius)", padding: "24px",
            }}>
              <p style={{
                fontSize: "0.8rem", color: "var(--primary-light)",
                fontWeight: 600, letterSpacing: "1px", marginBottom: "16px",
              }}>{category.toUpperCase()}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {items.map((skill) => (
                  <span key={skill} style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px", padding: "6px 14px",
                    fontSize: "0.88rem", color: "var(--text)", fontWeight: 500,
                  }}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}