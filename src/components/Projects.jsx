import { devProjects } from "../data/data";

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: "12px", fontSize: "0.9rem", letterSpacing: "1px" }}>
          WHAT I'VE BUILT
        </p>
        <h2 className="section-title">Development <span>Projects</span></h2>
        <p className="section-sub">Full-stack and frontend projects from my studies</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {devProjects.map((project, i) => (
            <div key={project.id} style={{
              background: "var(--card)", border: "1px solid var(--border)",
              borderRadius: "var(--radius)", padding: "32px",
              display: "grid", gridTemplateColumns: "1fr auto",
              gap: "32px", alignItems: "start",
              transition: "border-color 0.25s, transform 0.25s",
              cursor: "default",
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = project.color + "55";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div>
                <div style={{ display: "flex", gap: "10px", marginBottom: "12px", flexWrap: "wrap" }}>
                  <span className="tag">{project.type}</span>
                </div>
                <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.4rem", marginBottom: "8px" }}>
                  {project.title}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: "16px" }}>
                  {project.subtitle}
                </p>
                <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: "20px", maxWidth: "560px" }}>
                  {project.description}
                </p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px", marginBottom: "20px" }}>
                  {project.highlights.map((h, j) => (
                    <li key={j} style={{ color: "var(--muted)", fontSize: "0.88rem", display: "flex", gap: "8px" }}>
                      <span style={{ color: project.color }}>▸</span> {h}
                    </li>
                  ))}
                </ul>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {project.tech.map((t) => (
                    <span key={t} style={{
                      background: project.color + "18",
                      color: project.color,
                      border: `1px solid ${project.color}33`,
                      borderRadius: "6px", padding: "4px 12px", fontSize: "0.8rem", fontWeight: 500,
                    }}>{t}</span>
                  ))}
                </div>
              </div>

              <div style={{
                width: "56px", height: "56px", borderRadius: "14px",
                background: project.color + "22",
                border: `1px solid ${project.color}44`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.4rem", flexShrink: 0,
              }}>
                {i === 0 ? "🖥️" : i === 1 ? "🏥" : i === 2 ? "🐠" : "✅"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}