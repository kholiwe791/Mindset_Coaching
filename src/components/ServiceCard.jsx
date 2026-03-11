import React from "react";

function ServiceCard({ service }) {
  return (
    <div style={styles.card}>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <small>
        <b>Duration:</b> {service.duration}
      </small>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "20px",
    borderRadius: "8px",
    margin: "10px",
    width: "280px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
};

export default ServiceCard;