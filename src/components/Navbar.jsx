import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const colors = {
    navy: "#0f2a44",
    red: "#b30000",
    yellow: "#f2c94c",
    white: "#ffffff",
  };

  const [hovered, setHovered] = useState(null);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Packages", path: "/packages" },
    { name: "Contact", path: "/contact" },
    
  ];

  return (
    <nav
      style={{
        fontFamily: "'Inter', Arial, sans-serif", // <-- added font
        position: "fixed",
        top: 0,
        width: "100%",
        padding: "18px 40px",
        background: colors.navy,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "30px",
        zIndex: 1000,
        boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
      }}
    >
      {links.map((link, index) => {
        const isActive = location.pathname === link.path;
        const isHovered = hovered === index;

        return (
          <Link
            key={index}
            to={link.path}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            style={{
              textDecoration: "none",
              fontWeight: 600,
              padding: link.highlight ? "8px 18px" : "5px 0",
              borderRadius: link.highlight ? 25 : 0,
              transition: "all 0.3s ease",
              color: link.highlight
                ? colors.navy
                : isActive || isHovered
                ? colors.yellow
                : colors.white,
              background:
                link.highlight && (isHovered || isActive)
                  ? colors.red
                  : link.highlight
                  ? colors.yellow
                  : "transparent",
              transform: isHovered ? "translateY(-2px)" : "translateY(0)",
            }}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}

export default Navbar;