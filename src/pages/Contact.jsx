import React from "react";
import {
  Phone,
  Mail,
  Building2,
  Landmark,
  CheckCircle2,
  Hash,
  CreditCard,
  MapPin,
  Globe,
} from "lucide-react";

function Contact() {
  const colors = {
    navy: "#0f2a44",
    red: "#b30000",
    yellow: "#f2c94c",
    light: "#f5f5f5",
    white: "#ffffff",
  };

  return (
    <div style={{ fontFamily: "'Inter', Arial, sans-serif" }}>
      
      {/* HERO */}
      <section
        style={{
          background: `linear-gradient(135deg, ${colors.navy}, #1a3e5f)`,
          color: colors.white,
          padding: "100px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "3rem", fontWeight: "800" }}>CONTACT US</h1>
        <p style={{ maxWidth: 700, margin: "20px auto" }}>
          Get in touch to begin your journey toward healing, restoration and transformation.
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

      {/* CONTACT CARDS */}
      <section
        style={{
          padding: "80px 20px",
          background: colors.light,
        }}
      >
        <div
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 30,
          }}
        >
          {/* Phone */}
          <div
            style={{
              background: colors.white,
              padding: 30,
              borderRadius: 16,
              borderTop: `6px solid ${colors.red}`,
              boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
              textAlign: "center",
            }}
          >
            <Phone size={32} color={colors.red} />
            <h3 style={{ marginTop: 15, color: colors.navy }}>Phone</h3>
            <p>
              <a href="tel:+27815837623" style={{ color: colors.red, fontWeight: 600 }}>
                081 583 7623
              </a>
            </p>
          </div>

          {/* Email */}
          <div
            style={{
              background: colors.white,
              padding: 30,
              borderRadius: 16,
              borderTop: `6px solid ${colors.red}`,
              boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
              textAlign: "center",
            }}
          >
            <Mail size={32} color={colors.red} />
            <h3 style={{ marginTop: 15, color: colors.navy }}>Email</h3>
            <p>
              <a href="mailto:kgaole27@iCloud.com" style={{ color: colors.red, fontWeight: 600 }}>
                kgaole27@iCloud.com
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* BANK DETAILS */}
      <section style={{ padding: "80px 20px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", color: colors.navy }}>Bank Details</h2>

          <div
            style={{
              marginTop: 40,
              background: colors.white,
              padding: 40,
              borderRadius: 16,
              borderTop: `6px solid ${colors.red}`,
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            }}
          >
            <p><Landmark size={18} color={colors.red} /> <strong>Bank:</strong> FNB</p>
            <p><Building2 size={18} color={colors.red} /> <strong>Account Holder:</strong> Mindset Development Institute</p>
            <p><Hash size={18} color={colors.red} /> <strong>Account Number:</strong> 62895767758</p>
            <p><CreditCard size={18} color={colors.red} /> <strong>Account Type:</strong> Cheque Account</p>
            <p><MapPin size={18} color={colors.red} /> <strong>Branch Code:</strong> 250655</p>
            <p><Globe size={18} color={colors.red} /> <strong>Swift Code:</strong> FIRNZAJJ</p>
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section
        style={{
          background: colors.red,
          color: colors.white,
          textAlign: "center",
          padding: "60px 20px",
          fontWeight: 600,
        }}
      >
        HEALING | RESTORATION | TRANSFORMATION | GROWTH | THRIVING
      </section>
    </div>
  );
}

export default Contact;