// import React from "react";

// const TrustBadges = () => {
//   const badges = [
//     { icon: "🔒", text: "100% Secure Payments" },
//     { icon: "✈️", text: "Trusted Airlines" },
//     { icon: "💳", text: "No Hidden Charges" },
//     { icon: "📞", text: "24x7 Customer Support" },
//   ];

//   return (
//     <div style={styles.wrapper}>
//       {badges.map((b, i) => (
//         <div key={i} style={styles.card}>
//           <span style={styles.icon}>{b.icon}</span>
//           <p>{b.text}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// const styles = {
//   wrapper: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
//     gap: "20px",
//     padding: "40px 6%",
//     background: "#fff",
//   },
//   card: {
//     display: "flex",
//     alignItems: "center",
//     gap: "12px",
//     padding: "18px",
//     borderRadius: "12px",
//     boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
//     fontWeight: "600",
//   },
//   icon: { fontSize: "24px" },
// };

// export default TrustBadges;






import React from "react";

const TrustBadges = () => {
  const badges = [
    {
      icon: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png",
      title: "Secure Payments",
      desc: "256-bit SSL & PCI-DSS compliant",
    },
    {
      icon: "https://cdn-icons-png.flaticon.com/512/201/201623.png",
      title: "Trusted Airlines",
      desc: "Global & domestic airline partners",
    },
    {
      icon: "https://cdn-icons-png.flaticon.com/512/1792/1792931.png",
      title: "No Hidden Charges",
      desc: "Transparent & honest pricing",
    },
    {
      icon: "https://cdn-icons-png.flaticon.com/512/597/597177.png",
      title: "24x7 Support",
      desc: "Call, chat & email support",
    },
  ];

  return (
    <section className="trust-section">
      <div className="trust-grid">
        {badges.map((b, i) => (
          <div className="trust-card" key={i}>
            <div className="trust-icon">
              <img src={b.icon} alt={b.title} />
            </div>
            <div>
              <h4>{b.title}</h4>
              <p>{b.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .trust-section {
          padding: 5px 6%;
          background: #f8fbff;
        }

        .trust-grid {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 30px;
        }

        .trust-card {
          background: white;
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 22px 24px;
          border-radius: 18px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.08);
          transition: all 0.4s ease;
          cursor: default;
        }

        .trust-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 25px 60px rgba(11,94,215,0.15);
        }

        .trust-icon {
          width: 52px;
          height: 52px;
          background: linear-gradient(135deg,#0b5ed7,#003b95);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .trust-icon img {
          width: 26px;
          height: 26px;
          filter: brightness(0) invert(1);
        }

        .trust-card h4 {
          margin: 0;
          font-size: 16px;
          font-weight: 800;
          color: #0b1c3f;
        }

        .trust-card p {
          margin-top: 4px;
          font-size: 13px;
          color: #5f6f8a;
        }

        @media(max-width:600px){
          .trust-card {
            padding: 18px;
          }
        }
      `}</style>
    </section>
  );
};

export default TrustBadges;
