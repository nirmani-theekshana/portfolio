import { uiuxProjects } from "../data/data";
//import fintrackImg from "../assets/fintrack.png";

export default function UIUXProjects() {
  return (
    <section id="uiux" style={{ background: "var(--surface)" }}>
      <div className="container">
        <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: "12px", fontSize: "0.9rem", letterSpacing: "1px" }}>
          DESIGN WORK
        </p>
        <h2 className="section-title">UI/UX <span>Projects</span></h2>
        <p className="section-sub">Mobile app designs crafted in Figma</p>

        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
        }}>
          {uiuxProjects.map((project) => (
            <div key={project.id} style={{
              background: "var(--card)", border: "1px solid var(--border)",
              borderRadius: "var(--radius)", padding: "28px",
              transition: "border-color 0.25s, transform 0.25s",
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = project.color + "66";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {/* Color bar */}
              <div style={{
                height: "4px", background: project.color,
                borderRadius: "100px", marginBottom: "24px", opacity: 0.7,
              }} />

              <span className="tag" style={{ marginBottom: "16px", display: "inline-block" }}>
                {project.type}
              </span>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.3rem", marginBottom: "4px" }}>
                {project.title}
              </h3>
              <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginBottom: "16px" }}>
                {project.subtitle}
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "0.9rem", marginBottom: "20px" }}>
                {project.description}
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                {project.highlights.map((h, i) => (
                  <li key={i} style={{ color: "var(--muted)", fontSize: "0.85rem", display: "flex", gap: "8px" }}>
                    <span style={{ color: project.color, flexShrink: 0 }}>✦</span> {h}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: "20px" }}>
                <span style={{
                  background: project.color + "18", color: project.color,
                  border: `1px solid ${project.color}33`,
                  borderRadius: "6px", padding: "4px 12px", fontSize: "0.8rem", fontWeight: 500,
                }}>Figma</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}