import { volunteering } from "../data/data";

export default function Volunteering() {
  return (
    <section id="volunteering" style={{ background: "var(--surface)" }}>
      <div className="container">
        <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: "12px", fontSize: "0.9rem", letterSpacing: "1px" }}>
          GIVING BACK
        </p>
        <h2 className="section-title">Volunteering <span>Experience</span></h2>
        <p className="section-sub">Communities I've contributed to</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {volunteering.map((v, i) => (
            <div key={i} style={{
              display: "grid", gridTemplateColumns: "160px 1fr",
              gap: "24px",
            }}>
              {/* Timeline line */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <p style={{
                  color: "var(--muted)", fontSize: "0.8rem", textAlign: "right",
                  paddingTop: "6px", lineHeight: 1.5,
                }}>{v.period}</p>
              </div>
              <div style={{
                paddingLeft: "24px",
                borderLeft: "1px solid var(--border)",
                paddingBottom: i < volunteering.length - 1 ? "32px" : "0",
                position: "relative",
              }}>
                {/* Dot */}
                <div style={{
                  position: "absolute", left: "-5px", top: "8px",
                  width: "9px", height: "9px", borderRadius: "50%",
                  background: "var(--primary)", border: "2px solid var(--bg)",
                }} />
                <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.05rem", marginBottom: "4px" }}>{v.title}</h3>
                <p style={{ color: "var(--primary-light)", fontSize: "0.85rem", fontWeight: 600, marginBottom: "4px" }}>{v.role}</p>
                <p style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{v.org}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}