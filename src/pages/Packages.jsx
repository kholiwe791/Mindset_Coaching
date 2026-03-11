import React from "react";
import { CheckCircle2, Crown, Sparkles } from "lucide-react";

export default function Packages() {
  const colors = {
    navy: "#0f2a44",
    red: "#b30000",
    yellow: "#f2c94c",
    light: "#f5f5f5",
    white: "#ffffff",
  };

  const packages = [
    {
      title: "Full Divine Transformation Session",
      price: "R900",
      details: ["1 Powerful Transformation Session"],
    },
    {
      title: "Full Divine Transformation + Q&A",
      price: "R1,500",
      details: ["Full Transformation Session", "45-Minute Q&A Session"],
    },
    {
      title: "Session + 7 Days Support",
      price: "R2,000",
      details: [
        "Full Session",
        "7 Days Working with a Mindset Trainer",
        "Daily Accountability Support",
      ],
    },
    {
      title: "30 Days Transformation Program",
      price: "R8,000",
      highlight: true,
      details: [
        "Full Session",
        "30 Days Working with a Mindset Trainer",
        "Deep Behaviour Reset",
        "Personal Growth Strategy",
      ],
    },
    {
      title: "90 Days Personal Transformation",
      price: "R24,000",
      highlight: true,
      details: [
        "3 Months Coaching",
        "Personal Mindset Trainer",
        "Weekly Strategy Sessions",
        "Goal Achievement System",
      ],
    },
    {
      title: "180 Days Elite Coaching",
      price: "R48,000",
      highlight: true,
      details: [
        "6 Months Personal Coaching",
        "Advanced Mindset Reprogramming",
        "Structured Accountability",
        "Life & Purpose Alignment",
      ],
    },
    {
      title: "360 Days Ultimate Mentorship",
      price: "R96,000",
      highlight: true,
      premium: true,
      details: [
        "12 Months Personal Mentorship",
        "Full Identity & Mindset Shift",
        "Close Personal Guidance",
        "Long-Term Transformation Support",
      ],
    },
  ];

  return (
    <div style={{ fontFamily: "'Inter', Arial, sans-serif" }}>
      
      {/* HERO */}
      <section
        style={{
          background: `linear-gradient(135deg, ${colors.navy}, #1a3e5f)`,
          color: colors.white,
          padding: "100px 20px",
          textAlign: "center",
          position: "relative",
        }}
      >
        <Sparkles
          size={80}
          style={{ position: "absolute", top: 30, right: 30, opacity: 0.08 }}
        />

        <h1 style={{ fontSize: "3rem", fontWeight: "800" }}>
          TRANSFORMATION PACKAGES
        </h1>

        <p style={{ maxWidth: 700, margin: "20px auto", opacity: 0.9 }}>
          Choose the level of support that matches your goals —
          from a single breakthrough session to full-year personal mentorship.
        </p>
      </section>

      {/* CONFIDENTIALITY STRIP */}
      <div
        style={{
          background: colors.yellow,
          color: colors.navy,
          padding: 15,
          textAlign: "center",
          fontWeight: 700,
        }}
      >
        <CheckCircle2 size={18} style={{ marginRight: 8 }} />
        Sessions are private, confidential and professional
      </div>

      {/* PACKAGES */}
      <section style={{ padding: "80px 20px", background: colors.light }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 30,
            maxWidth: 1200,
            margin: "0 auto",
          }}
        >
          {packages.map((pkg, index) => (
            <div
              key={index}
              style={{
                background: colors.white,
                padding: 35,
                borderRadius: 20,
                borderTop: `6px solid ${colors.red}`,
                boxShadow: pkg.highlight
                  ? "0 18px 45px rgba(179,0,0,0.25)"
                  : "0 8px 25px rgba(0,0,0,0.08)",
                transform: pkg.highlight ? "scale(1.03)" : "scale(1)",
                transition: "all 0.3s ease",
                position: "relative",
              }}
            >
              {pkg.premium && (
                <div
                  style={{
                    position: "absolute",
                    top: -14,
                    right: 20,
                    background: colors.yellow,
                    padding: "6px 16px",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Crown size={14} />
                  ELITE
                </div>
              )}

              <h3 style={{ color: colors.red, marginBottom: 8 }}>
                {pkg.title}
              </h3>

              <h2
                style={{
                  color: colors.navy,
                  marginBottom: 25,
                  fontSize: "1.8rem",
                }}
              >
                {pkg.price}
              </h2>

              <ul style={{ listStyle: "none", padding: 0 }}>
                {pkg.details.map((detail, i) => (
                  <li
                    key={i}
                    style={{
                      margin: "10px 0",
                      display: "flex",
                      gap: 10,
                      alignItems: "center",
                      color: "#444",
                    }}
                  >
                    <CheckCircle2 size={18} color={colors.red} />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}