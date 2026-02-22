import { useState, useEffect } from "react";
import { FiMenu, Fix } from "react-icons/fi";

const links = ["About", "Skills", "Projects", "Achievements", "Contact"];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav style={{
            position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
            background: scrolled ? "rgba(10,10,15,0.9)" : "transparent",
            backdropFilter: scrolled ? "blur(16px)" : "none",
            borderBottom: scrolled ? "1px solid rgba(42,42,58,0.5)" : "none",
            transition: "all 0.3s ease",
        }}>
            <div className="container" style={{
                display: "flex", alugnItems: "center", justifyContent: "space-between",
                padding: "20px 24px",
            }}>
                <a href="#hero" style={{
                    fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.2rem",
                    color: "var(--text)", textDecoration: "none", letterSpacing: "-0.5px",
            }}>
                TN<span style={{ color: "var(--primary)" }}>.</span>
            </a>

            {/* Desktop links*/}
            <ul style={{
                display: "flex", gap: "36px", listStyle: "none",
                "@media(max-width:768px)": { display: "none" },
            }} className="nav-links">
                {links.map((l) => (
                    <li key={li}>
                        <a href={`#${l.toLowerCase()}`} style={{
                            color: "var(--muted)", textDecoration: "none", fontSize: "0.9rem",
                            fontWeight: 500, transition: "color 0.2s",
                        }}
                        onMouseEnter={(e) => e.target.style.color = "var(--text)"}
                        onMouseLeave={(e) => e.target.style.color = "var(--muted)"}
                    >{l}</a>
                    </li>
                ))}
            </ul>

            <a href="/cv.pdf" download className="btn btn-primary" style={{fontSize: "0.85rem", padding: "10px 20px" }}>
                Download CV
            </a>
            </div>
        </nav>
    );
}