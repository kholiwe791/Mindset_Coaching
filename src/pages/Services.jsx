import React from "react";
import { UserRound, Heart, UsersRound, Home as HomeIcon, CheckCircle2, Sparkles } from "lucide-react";

export default function Services() {
  const colors = {
    navy: "#0f2a44",
    red: "#b30000",
    yellow: "#f2c94c",
    light: "#f5f5f5",
    white: "#ffffff",
  };

  const services = [
    {
      title: "1-on-1 Mindset Coaching",
      description:
        "Personalized coaching sessions to help you overcome limiting beliefs and build confidence.",
      duration: "60 mins",
      icon: UserRound,
    },
    {
      title: "Career Clarity Coaching",
      description: "Guidance to help you find your purpose and direction.",
      duration: "45 mins",
      icon: Heart,
    },
    {
      title: "Confidence Building Program",
      description:
        "Structured sessions focused on self-esteem and personal growth.",
      duration: "4 weeks",
      icon: HomeIcon,
    },
    {
      title: "Goal Setting & Accountability",
      description:
        "Set clear goals and track your progress with weekly check-ins.",
      duration: "30 mins weekly",
      icon: UsersRound,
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
          style={{ position: "absolute", top: 30, right: 30, opacity: 0.1 }}
        />
        <h1 style={{ fontSize: "3rem", fontWeight: "800" }}>OUR SERVICES</h1>
        <p style={{ maxWidth: 700, margin: "20px auto", fontSize: "1.1rem" }}>
          Explore our range of coaching programs designed to empower your mindset,
          boost confidence, and achieve your goals.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
          {["HEALING", "RESTORATION", "TRANSFORMATION", "GROWTH", "THRIVING"].map((v, i) => (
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

      {/* SERVICES GRID */}
      <section style={{ padding: "80px 20px", background: colors.light }}>
        <h2 style={{ textAlign: "center", color: colors.navy, fontSize: "2.2rem", marginBottom: 40 }}>
          Coaching Programs
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 28,
            maxWidth: 1200,
            margin: "0 auto",
          }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                style={{
                  background: colors.white,
                  padding: 30,
                  borderRadius: 16,
                  borderTop: `6px solid ${colors.red}`,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
                }}
              >
                <Icon size={40} color={colors.red} />
                <h3 style={{ marginTop: 20, color: colors.navy }}>{service.title}</h3>
                <p style={{ marginTop: 10, marginBottom: 15, color: colors.navy, fontSize: "0.95rem" }}>
                  {service.description}
                </p>
                <p style={{ fontWeight: 600, color: colors.red }}>
                  Duration: {service.duration}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}