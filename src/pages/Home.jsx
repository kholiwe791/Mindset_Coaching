import React from "react";
import {
  Phone,
  Mail,
  Heart,
  Users,
  UserRound,
  UsersRound,
  Home as HomeIcon,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

function Home() {
  const colors = {
    navy: "#0f2a44",
    red: "#b30000",
    yellow: "#f2c94c",
    light: "#f5f5f5",
    white: "#ffffff",
    green: "#00b347",
    greenDark: "#00772f",
    greenLight: "#00e07f",
  };

  const values = ["HEALING", "RESTORATION", "TRANSFORMATION", "GROWTH", "THRIVING"];

  const services = [
    { name: "INDIVIDUAL COUNSELLING", icon: UserRound },
    { name: "COUPLES COUNSELING", icon: Heart },
    { name: "FAMILY COUNSELLING", icon: HomeIcon },
    { name: "GROUP COUNSELLING", icon: UsersRound },
    { name: "FAMILY CONFLICT RESOLUTION", icon: Users },
  ];

  const packages = [
    {
      title: "Standard Rate",
      price: "R875.00",
      highlight: false,
      details: [
        "Per session",
        "For fewer than 4 sessions",
        "1 hour per session",
        "Private & confidential",
      ],
    },
    {
      title: "4 Sessions Package",
      price: "R3,400",
      highlight: false,
      details: ["R850 per session", "4 one-hour sessions", "2 payments available"],
    },
    {
      title: "8 Sessions Package",
      price: "R6,200",
      highlight: true,
      details: ["R775 per session", "8 one-hour sessions", "Extended transformation support"],
    },
    {
      title: "12 Sessions Package",
      price: "R8,700",
      highlight: false,
      details: ["R725 per session", "12 sessions", "Flexible payments"],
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
          size={90}
          style={{ position: "absolute", top: 30, right: 30, opacity: 0.1 }}
        />

        {/* Smart Logo / Title */}
        <h1
          style={{
            fontSize: "4rem",
            fontWeight: 900,
            letterSpacing: "0.15em",
            lineHeight: 1.2,
            background: `linear-gradient(90deg, ${colors.greenLight}, ${colors.green}, ${colors.greenDark})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "2px 2px 6px rgba(0,0,0,0.25)",
            marginBottom: 15,
          }}
        >
          E.M.E.L.D.T
        </h1>

        {/* Underline Bar */}
        <div
          style={{
            width: 120,
            height: 4,
            background: colors.green,
            margin: "0 auto 20px",
            borderRadius: 2,
            animation: "pulse 2s infinite",
          }}
        />

        <p style={{ maxWidth: 800, margin: "20px auto", fontSize: "1.1rem" }}>
          A guided process that helps you understand your thinking patterns,
          break limiting beliefs, and build strong mindsets that lead to
          confidence, resilience, and lasting success.
        </p>

        <p style={{ fontStyle: "italic", marginBottom: 30 }}>
          Understand yourself and your relationships better to manage and make better decisions.
        </p>

        {/* Value pills */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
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

      {/* YELLOW STRIP */}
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

      {/* SERVICES */}
      <section style={{ padding: "80px 20px", textAlign: "center" }}>
        <h2 style={{ color: colors.navy, fontSize: "2.2rem" }}>Our Services</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
            maxWidth: 1100,
            margin: "40px auto",
          }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                style={{
                  border: `2px solid ${colors.red}`,
                  borderRadius: 16,
                  padding: 30,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                }}
              >
                <Icon size={32} color={colors.red} />
                <h4 style={{ marginTop: 15, color: colors.navy }}>{service.name}</h4>
              </div>
            );
          })}
        </div>
      </section>

      {/* PACKAGES */}
      <section style={{ background: colors.light, padding: "80px 20px" }}>
        <h2 style={{ textAlign: "center", color: colors.navy }}>Counselling Packages</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 28,
            maxWidth: 1200,
            margin: "40px auto",
          }}
        >
          {packages.map((pkg, index) => (
            <div
              key={index}
              style={{
                background: colors.white,
                padding: 30,
                borderRadius: 16,
                borderTop: `6px solid ${colors.red}`,
                boxShadow: pkg.highlight
                  ? "0 16px 40px rgba(179,0,0,0.25)"
                  : "0 6px 20px rgba(0,0,0,0.08)",
                transform: pkg.highlight ? "scale(1.05)" : "scale(1)",
                position: "relative",
              }}
            >
              {pkg.highlight && (
                <div
                  style={{
                    position: "absolute",
                    top: -12,
                    right: 20,
                    background: colors.yellow,
                    padding: "5px 14px",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  POPULAR
                </div>
              )}

              <h3 style={{ color: colors.red }}>{pkg.title}</h3>
              <h2 style={{ color: colors.navy }}>{pkg.price}</h2>

              <ul style={{ listStyle: "none", padding: 0 }}>
                {pkg.details.map((d, i) => (
                  <li key={i} style={{ margin: "8px 0" }}>
                    <CheckCircle2 size={14} color={colors.red} /> {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section
        style={{
          background: colors.red,
          color: colors.white,
          textAlign: "center",
          padding: "60px 20px",
        }}
      >
        <h2 style={{ marginBottom: 15, fontSize: "1.8rem" }}>
          <a
            href="/contact"
            style={{
              color: colors.white,
              textDecoration: "none", // removes underline
              cursor: "pointer",
            }}
          >
            Contact Us
          </a>
        </h2>

        <p>
          <Phone size={18} />{" "}
          <a href="tel:+27815837623" style={{ color: colors.yellow }}>
            081 583 7623
          </a>
        </p>

        <p>
          <Mail size={18} />{" "}
          <a href="mailto:kgaole27@iCloud.com" style={{ color: colors.yellow }}>
            kgaole27@iCloud.com
          </a>
        </p>
      </section>

      {/* Pulse animation for underline */}
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 0.5; transform: scaleX(0.9);}
            50% { opacity: 1; transform: scaleX(1.05);}
            100% { opacity: 0.5; transform: scaleX(0.9);}
          }
        `}
      </style>
    </div>
  );
}

export default Home;