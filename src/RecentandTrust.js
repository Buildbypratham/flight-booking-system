import React from "react";

const recentRoutes = [
  "Mumbai → Delhi",
  "Bengaluru → Goa",
  "Pune → Hyderabad",
  "Chennai → Kochi",
];

const trustItems = [
  { icon: "🔒", text: "Secure Payments" },
  { icon: "⭐", text: "Trusted by 1M+ Users" },
  { icon: "📞", text: "24/7 Customer Support" },
];

const RecentAndTrust = () => {
  return (
    <section style={styles.wrapper}>
      <div style={styles.container}>
        {/* LEFT – RECENT SEARCHES */}
        <div style={styles.left}>
          <h3 style={styles.heading}>Recently Searched</h3>

          <div style={styles.pills}>
            {recentRoutes.map((route, index) => (
              <span key={index} style={styles.pill}>
                {route}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT – TRUST BADGES */}
        <div style={styles.right}>
          {trustItems.map((item, index) => (
            <div key={index} style={styles.trustItem}>
              <span style={styles.trustIcon}>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  wrapper: {
    padding: "40px 16px",
    display: "flex",
    justifyContent: "center",
  },

  container: {
    width: "100%",
    maxWidth: "1200px",
    background: "#FFFFFF",
    borderRadius: "16px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
    padding: "24px 28px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "24px",
    flexWrap: "wrap",
  },

  left: {
    flex: 1,
    minWidth: "260px",
  },

  heading: {
    marginBottom: "12px",
    fontSize: "18px",
    fontWeight: "700",
    color: "#1F2933",
  },

  pills: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },

  pill: {
    padding: "8px 14px",
    background: "#F4F7FE",
    borderRadius: "999px",
    fontSize: "14px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },

  right: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "flex-end",
  },

  trustItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#1F2933",
  },

  trustIcon: {
    fontSize: "18px",
  },
};

export default RecentAndTrust;
