import React from "react";

const reasons = [
  {
    title: "Best Price Guarantee",
    text: "We compare hundreds of airlines to get you the lowest fare.",
  },
  {
    title: "No Hidden Charges",
    text: "What you see is what you pay. Transparent pricing always.",
  },
  {
    title: "Trusted Worldwide",
    text: "Millions of travelers trust SkyBooker every year.",
  },
];

const WhySkyBooker = () => {
  return (
    <section style={styles.section}>
      <h2 style={styles.title}>Why Book With SkyBooker?</h2>

      <div style={styles.row}>
        {reasons.map((r, i) => (
          <div key={i} style={styles.card}>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "80px 16px",
    background: "#FFFFFF",
    textAlign: "center",
  },
  title: {
    fontSize: "34px",
    fontWeight: "800",
    marginBottom: "40px",
  },
  row: {
    display: "flex",
    gap: "24px",
    justifyContent: "center",
    flexWrap: "wrap",
    maxWidth: "1100px",
    margin: "0 auto",
  },
  card: {
    background: "#FFFFFF",
    borderRadius: "16px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
    padding: "32px",
    maxWidth: "300px",
  },
};

export default WhySkyBooker;
