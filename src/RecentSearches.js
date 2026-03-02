// import React from "react";

// const routes = [
//   "Mumbai → Delhi",
//   "Bangalore → Goa",
//   "Delhi → Dubai",
//   "Pune → Hyderabad",
// ];

// const RecentSearches = () => {
//   return (
//     <section style={styles.section}>
//       <h3>Recently Searched Routes</h3>
//       <div style={styles.list}>
//         {routes.map((r, i) => (
//           <span key={i} style={styles.badge}>{r}</span>
//         ))}
//       </div>
//     </section>
//   );
// };

// const styles = {
//   section: { padding: "50px 6%", background: "#f4f7fe" },
//   list: { display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "15px" },
//   badge: {
//     background: "#fff",
//     padding: "10px 16px",
//     borderRadius: "20px",
//     boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
//   },
// };

// export default RecentSearches;











import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const RecentSearches = () => {
  const navigate = useNavigate();
  const [searches, setSearches] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check login status
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);

    // Load recent searches from localStorage
    const savedSearches = JSON.parse(localStorage.getItem("recentSearches")) || [];
    setSearches(savedSearches);
  }, []);

  if (!isLoggedIn) return null; // Hide component if not logged in

  return (
    <section className="recent-section">
      <div className="recent-wrapper">
        <h3>Recent Searches</h3>

        <div className="recent-list">
          {searches.map((s, i) => (
            <div
              key={i}
              className="recent-card"
              onClick={() =>
                navigate("/FlightResults", { state: { from: s.from, to: s.to, date: s.date } })
              }
            >
              <div className="route">
                <span>{s.from}</span>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/684/684908.png"
                  alt="flight"
                />
                <span>{s.to}</span>
              </div>
              <div className="date">{s.date}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .recent-section {
          padding: 4px 6%;
          background: #f4f7fe;
        }

        .recent-wrapper {
          max-width: 1200px;
          margin: auto;
        }

        .recent-wrapper h3 {
          font-size: 22px;
          font-weight: 800;
          color: #0b1c3f;
          margin-bottom: 18px;
        }

        .recent-list {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .recent-card {
          background: #fff;
          border-radius: 16px;
          padding: 14px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          min-width: 220px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.08);
          cursor: pointer;
          transition: all 0.35s ease;
        }

        .recent-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 22px 50px rgba(11,94,215,0.18);
        }

        .route {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          color: #0b1c3f;
        }

        .route img {
          width: 18px;
          height: 18px;
          opacity: 0.7;
        }

        .date {
          font-size: 13px;
          color: #5f6f8a;
          white-space: nowrap;
        }

        @media (max-width: 600px) {
          .recent-card {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default RecentSearches;