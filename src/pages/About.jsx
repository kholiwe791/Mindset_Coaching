import React from "react";
import {
  HeartHandshake,
  Frown,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function About() {
  const colors = {
    navy: "#0f2a44",
    red: "#b30000",
    yellow: "#f2c94c",
    light: "#f5f5f5",
    white: "#ffffff",
  };

  const struggles = [
    "Anger",
    "Depression",
    "Rejection",
    "Low self-esteem",
    "Suicidal thoughts",
    "Procrastination",
    "Anxiety",
    "Negative thinking",
    "Inferiority complex",
    "Backsliding (for Christians)",
    "Lack of self-confidence",
    "Having many goals and dreams but unable to achieve them",
  ];

  const values = ["HEALING", "RESTORATION", "TRANSFORMATION", "GROWTH", "THRIVING"];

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
        <Sparkles size={80} style={{ position: "absolute", top: 30, right: 30, opacity: 0.1 }} />
        <h1 style={{ fontSize: "3rem", fontWeight: "800" }}>
          ABOUT OUR COUNSELLING SESSIONS
        </h1>
        <p style={{ maxWidth: 800, margin: "20px auto", fontSize: "1.1rem" }}>
          We provide professional mindset development counselling designed to help individuals heal emotionally, rebuild confidence, and transform their thinking patterns.
        </p>

        {/* Value pills */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 30 }}>
          {values.map((v, i) => (
            <span
              key={i}
              style={{
                padding: "10px 20px",
                border: `2px solid ${colors.yellow}`,
                color: colors.yellow,
                borderRadius: 30,
                fontWeight: 600,
              }}
            >
              {v}
            </span>
          ))}
        </div>
      </section>

      {/* WHO IT'S FOR / STRUGGLES */}
      <section style={{ padding: "80px 20px", background: colors.light }}>
        <h2 style={{ textAlign: "center", color: colors.navy, fontSize: "2.2rem", marginBottom: 20 }}>
          Who These Sessions Are For
        </h2>

        <p style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 40px auto", color: "#555" }}>
          Our sessions are designed for individuals who may be struggling emotionally, mentally, or spiritually and need structured guidance, support, and restoration.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
            maxWidth: 1100,
            margin: "0 auto",
          }}
        >
          {struggles.map((item, index) => (
            <div
              key={index}
              style={{
                background: colors.white,
                padding: 25,
                borderRadius: 16,
                borderLeft: `6px solid ${colors.red}`,
                boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <CheckCircle2 size={22} color={colors.red} />
              <span style={{ color: colors.navy, fontWeight: 500 }}>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION */}
      <section style={{ padding: "80px 20px", textAlign: "center" }}>
        <HeartHandshake size={40} color={colors.red} />
        <h2 style={{ color: colors.navy, marginTop: 20 }}>Our Mission</h2>
        <p style={{ maxWidth: 800, margin: "20px auto", fontSize: "1.05rem", color: "#555" }}>
          We aim to help individuals break free from limiting beliefs, destructive thinking patterns, and emotional pain — guiding them toward healing, clarity, purpose, confidence, and lasting transformation.
        </p>
      </section>

      {/* CONFIDENTIALITY STRIP */}
      <div
        style={{
          background: colors.red,
          color: colors.white,
          padding: 20,
          textAlign: "center",
          fontWeight: 600,
        }}
      >
        <CheckCircle2 size={18} style={{ marginRight: 8 }} />
        All sessions are private, confidential, and professionally guided
      </div>
    </div>
  );
}