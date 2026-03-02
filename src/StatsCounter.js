// import React from "react";

// const stats = [
//   { value: "5M+", label: "Happy Travelers" },
//   { value: "120+", label: "Destinations" },
//   { value: "50+", label: "Airlines" },
//   { value: "24/7", label: "Support" },
// ];

// const StatsCounter = () => {
//   return (
//     <section style={styles.wrapper}>
//       {stats.map((s, i) => (
//         <div key={i}>
//           <h2>{s.value}</h2>
//           <p>{s.label}</p>
//         </div>
//       ))}
//     </section>
//   );
// };

// const styles = {
//   wrapper: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
//     padding: "60px 6%",
//     background: "linear-gradient(135deg,#0b5ed7,#084298)",
//     color: "#fff",
//     textAlign: "center",
//   },
// };

// export default StatsCounter;











import React, { useEffect, useRef, useState } from "react";

const stats = [
  { value: 5000000, label: "Happy Travelers", suffix: "+", icon: "🧳" },
  { value: 120, label: "Destinations Worldwide", suffix: "+", icon: "🌍" },
  { value: 50, label: "Trusted Airlines", suffix: "+", icon: "✈️" },
  { value: 24, label: "Customer Support", suffix: "/7", icon: "📞" },
];

const StatsCounter = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));

  /* 👀 Scroll Trigger */
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.35 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  /* 🔢 Count Animation */
  useEffect(() => {
    if (!visible) return;

    stats.forEach((stat, i) => {
      let start = 0;
      const duration = 1600;
      const stepTime = 30;
      const increment = stat.value / (duration / stepTime);

      const counter = setInterval(() => {
        start += increment;
        if (start >= stat.value) {
          start = stat.value;
          clearInterval(counter);
        }
        setCounts((prev) => {
          const updated = [...prev];
          updated[i] = Math.floor(start);
          return updated;
        });
      }, stepTime);
    });
  }, [visible]);

  return (
    <section className="stats-section" ref={sectionRef}>
      <style>{`
        :root {
          --brand-primary: #0b5ed7;
          --brand-accent: #ffb703;
          --glass-bg: rgba(255,255,255,.14);
        }

        .stats-section {
          padding: 100px 6%;
          background:
            radial-gradient(circle at top, rgba(30,60,114,.9), #020617),
            linear-gradient(135deg, var(--brand-primary), #002b6f);
          color: white;
          position: relative;
          overflow: hidden;
        }

        /* ✈️ Airplane */
        .plane {
          position: absolute;
          top: 25%;
          left: -120px;
          font-size: 72px;
          opacity: .12;
          animation: fly 16s linear infinite;
        }

        @keyframes fly {
          0% { transform: translateX(-150px) rotate(5deg); }
          100% { transform: translateX(120vw) rotate(8deg); }
        }

        .stats-grid {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px,1fr));
          gap: 32px;
          z-index: 2;
          position: relative;
        }

        .stat-card {
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,.25);
          border-radius: 26px;
          padding: 42px 22px;
          text-align: center;
          box-shadow: 0 18px 55px rgba(0,0,0,.35);
          transform: translateY(60px) scale(.95);
          opacity: 0;
          transition: all .8s cubic-bezier(.22,.61,.36,1);
        }

        .stat-card.show {
          transform: translateY(0) scale(1);
          opacity: 1;
        }

        .stat-card:hover {
          transform: translateY(-12px) scale(1.06);
          box-shadow:
            0 35px 80px rgba(0,0,0,.6),
            0 0 40px rgba(255,183,3,.45);
        }

        .icon {
          font-size: 46px;
          margin-bottom: 14px;
        }

        .value {
          font-size: 46px;
          font-weight: 900;
          background: linear-gradient(90deg,#ffd000,#ff8c00);
          -webkit-background-clip: text;
          color: transparent;
          letter-spacing: 1px;
        }

        .label {
          margin-top: 10px;
          font-size: 15px;
          opacity: .9;
          letter-spacing: .6px;
        }

        @media(max-width:768px){
          .stats-section { padding: 70px 5%; }
          .value { font-size: 38px; }
        }
      `}</style>

      <div className="plane">✈️</div>

      <div className="stats-grid">
        {stats.map((s, i) => (
          <div
            key={i}
            className={`stat-card ${visible ? "show" : ""}`}
            style={{ transitionDelay: `${i * 120}ms` }}
          >
            <div className="icon">{s.icon}</div>
            <div className="value">
              {counts[i].toLocaleString()}
              {s.suffix}
            </div>
            <div className="label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsCounter;
