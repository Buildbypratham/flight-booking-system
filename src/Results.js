// // import React from 'react';
// // import Navbar from './Navbar';

// // const Results = () => {
// //   const flights = [
// //     { id: 1, airline: 'British Airways', time: '10:00 AM - 8:00 PM', price: '$450', duration: '7h 00m' },
// //     { id: 2, airline: 'Virgin Atlantic', time: '1:00 PM - 11:00 PM', price: '$520', duration: '7h 15m' }
// //   ];

// //   return (
// //     <div style={{background: '#f8f9ff', minHeight: '100vh'}}>
// //       <Navbar />
// //       <div style={{maxWidth: '900px', margin: '40px auto', padding: '0 20px'}}>
// //         <h2 style={{marginBottom: '30px'}}>Available Flights</h2>
// //         {flights.map(f => (
// //           <div key={f.id} style={styles.card}>
// //             <div>
// //               <div style={{fontWeight: '800', fontSize: '18px'}}>{f.airline}</div>
// //               <div style={{color: '#5f6368', marginTop: '5px'}}>{f.time}</div>
// //             </div>
// //             <div style={{textAlign: 'center'}}>
// //               <div style={{fontSize: '14px', fontWeight: '700'}}>{f.duration}</div>
// //               <div style={styles.line}></div>
// //               <div style={{fontSize: '12px', color: '#1a73e8'}}>Non-stop</div>
// //             </div>
// //             <div style={{textAlign: 'right'}}>
// //               <div style={{fontSize: '24px', fontWeight: '800', color: '#1a73e8'}}>{f.price}</div>
// //               <button style={styles.selectBtn} onClick={() => window.location.href='/seats'}>Select</button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // const styles = {
// //   card: {
// //     background: 'white', padding: '30px', borderRadius: '24px', display: 'flex',
// //     justifycontent: 'space-between', alignItems: 'center', marginBottom: '20px',
// //     boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
// //   },
// //   line: { width: '100px', height: '2px', background: '#e0e0e0', margin: '8px auto', position: 'relative' },
// //   selectBtn: { background: '#1a73e8', color: 'white', border: 'none', padding: '10px 25px', borderRadius: '10px', fontWeight: '700', marginTop: '10px', cursor: 'pointer' }
// // };

// // export default Results;








// // import React from "react";
// // import { useLocation, useNavigate } from "react-router-dom";
// // import Navbar from "./Navbar";

// // const Results = () => {
// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   const query = new URLSearchParams(location.search)
// //     .get("query")
// //     ?.toLowerCase() || "";

// //   // 60+ flights mock data
// //   const flights = [
// //     { id: 1, airline: "IndiGo", from: "Delhi", to: "Mumbai", time: "06:00 - 08:10", price: "$120", duration: "2h 10m" },
// //     { id: 2, airline: "Air India", from: "Delhi", to: "Bangalore", time: "07:30 - 10:15", price: "$180", duration: "2h 45m" },
// //     { id: 3, airline: "Vistara", from: "Mumbai", to: "Delhi", time: "09:00 - 11:05", price: "$140", duration: "2h 05m" },
// //     { id: 4, airline: "SpiceJet", from: "Pune", to: "Delhi", time: "12:00 - 14:20", price: "$110", duration: "2h 20m" },
// //     { id: 5, airline: "Akasa Air", from: "Ahmedabad", to: "Mumbai", time: "14:00 - 15:30", price: "$95", duration: "1h 30m" },

// //     // Auto-generate more flights
// //     ...Array.from({ length: 60 }, (_, i) => ({
// //       id: i + 6,
// //       airline: ["IndiGo", "Air India", "Vistara", "SpiceJet", "Akasa Air"][i % 5],
// //       from: ["Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai"][i % 5],
// //       to: ["Goa", "Pune", "Kolkata", "Jaipur", "Ahmedabad"][i % 5],
// //       time: `${6 + (i % 12)}:00 - ${8 + (i % 12)}:15`,
// //       price: `$${90 + (i % 8) * 20}`,
// //       duration: `${1 + (i % 3)}h ${10 + (i % 50)}m`,
// //     })),
// //   ];

// //   // 🔍 FILTER LOGIC
// //   const filteredFlights = flights.filter((f) =>
// //     `${f.airline} ${f.from} ${f.to}`
// //       .toLowerCase()
// //       .includes(query)
// //   );

// //   return (
// //     <div style={{ background: "#f8f9ff", minHeight: "100vh" }}>
// //       <Navbar />

// //       <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "0 20px" }}>
// //         <h2 style={{ marginBottom: "20px", fontWeight: "800" }}>
// //           {query
// //             ? `Search Results for "${query}"`
// //             : "All Available Flights"}
// //         </h2>

// //         {filteredFlights.length === 0 && (
// //           <div style={{ marginTop: "40px", fontWeight: "600" }}>
// //             No flights found 😕
// //           </div>
// //         )}

// //         {filteredFlights.map((f) => (
// //           <div
// //             key={f.id}
// //             style={styles.card}
// //             onMouseEnter={(e) => {
// //               e.currentTarget.style.transform = "translateY(-4px)";
// //               e.currentTarget.style.boxShadow =
// //                 "0 12px 30px rgba(0,0,0,0.1)";
// //             }}
// //             onMouseLeave={(e) => {
// //               e.currentTarget.style.transform = "translateY(0)";
// //               e.currentTarget.style.boxShadow =
// //                 "0 6px 25px rgba(0,0,0,0.06)";
// //             }}
// //           >
// //             <div>
// //               <div style={styles.airline}>{f.airline}</div>
// //               <div style={styles.route}>
// //                 {f.from} → {f.to}
// //               </div>
// //               <div style={styles.time}>{f.time}</div>
// //             </div>

// //             <div style={{ textAlign: "center" }}>
// //               <div style={styles.duration}>{f.duration}</div>
// //               <div style={styles.nonStop}>Non-stop</div>
// //             </div>

// //             <div style={{ textAlign: "right" }}>
// //               <div style={styles.price}>{f.price}</div>
// //               <button
// //                 style={styles.selectBtn}
// //                 onClick={() => navigate("/seats")}
// //               >
// //                 Select
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // const styles = {
// //   card: {
// //     background: "white",
// //     padding: "30px",
// //     borderRadius: "24px",
// //     display: "flex",
// //     justifyContent: "space-between",
// //     alignItems: "center",
// //     marginBottom: "20px",
// //     transition: "all 0.25s ease",
// //     boxShadow: "0 6px 25px rgba(0,0,0,0.06)",
// //   },
// //   airline: { fontSize: "18px", fontWeight: "800" },
// //   route: { fontSize: "14px", marginTop: "4px" },
// //   time: { fontSize: "13px", color: "#5f6368", marginTop: "4px" },
// //   duration: { fontWeight: "700" },
// //   nonStop: { fontSize: "12px", color: "#1a73e8" },
// //   price: { fontSize: "24px", fontWeight: "800", color: "#1a73e8" },
// //   selectBtn: {
// //     background: "#1a73e8",
// //     color: "white",
// //     border: "none",
// //     padding: "10px 28px",
// //     borderRadius: "10px",
// //     marginTop: "10px",
// //     fontWeight: "700",
// //     cursor: "pointer",
// //   },
// // };

// // export default Results;







// import React from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import Navbar from "./Navbar";

// const Results = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const query = new URLSearchParams(location.search)
//     .get("query")
//     ?.toLowerCase() || "";

//   // 60+ flights mock data with dates
//   const flights = [
//     { id: 1, airline: "IndiGo", from: "Delhi", to: "Mumbai", time: "06:00 - 08:10", price: "$120", duration: "2h 10m", date: "2026-01-15" },
//     { id: 2, airline: "Air India", from: "Delhi", to: "Bangalore", time: "07:30 - 10:15", price: "$180", duration: "2h 45m", date: "2026-01-16" },
//     { id: 3, airline: "Vistara", from: "Mumbai", to: "Delhi", time: "09:00 - 11:05", price: "$140", duration: "2h 05m", date: "2026-01-17" },
//     { id: 4, airline: "SpiceJet", from: "Pune", to: "Delhi", time: "12:00 - 14:20", price: "$110", duration: "2h 20m", date: "2026-01-18" },
//     { id: 5, airline: "Akasa Air", from: "Ahmedabad", to: "Mumbai", time: "14:00 - 15:30", price: "$95", duration: "1h 30m", date: "2026-01-19" },

//     // Auto-generate more flights with dates
//     ...Array.from({ length: 60 }, (_, i) => ({
//       id: i + 6,
//       airline: ["IndiGo", "Air India", "Vistara", "SpiceJet", "Akasa Air"][i % 5],
//       from: ["Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai"][i % 5],
//       to: ["Goa", "Pune", "Kolkata", "Jaipur", "Ahmedabad"][i % 5],
//       time: `${6 + (i % 12)}:00 - ${8 + (i % 12)}:15`,
//       price: `$${90 + (i % 8) * 20}`,
//       duration: `${1 + (i % 3)}h ${10 + (i % 50)}m`,
//       date: `2026-01-${(i % 28) + 1 < 10 ? "0" + ((i % 28) + 1) : (i % 28) + 1}` // 2026-01-01 → 2026-01-28
//     })),
//   ];

//   // 🔍 FILTER LOGIC
//   const filteredFlights = flights.filter((f) =>
//     `${f.airline} ${f.from} ${f.to}`
//       .toLowerCase()
//       .includes(query)
//   );

//   return (
//     <div style={{ background: "#f8f9ff", minHeight: "100vh" }}>
//       <Navbar />

//       <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "0 20px" }}>
//         <h2 style={{ marginBottom: "20px", fontWeight: "800" }}>
//           {query
//             ? `Search Results for "${query}"`
//             : "All Available Flights"}
//         </h2>

//         {filteredFlights.length === 0 && (
//           <div style={{ marginTop: "40px", fontWeight: "600" }}>
//             No flights found 😕
//           </div>
//         )}

//         {filteredFlights.map((f) => (
//           <div
//             key={f.id}
//             style={styles.card}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "translateY(-4px)";
//               e.currentTarget.style.boxShadow =
//                 "0 12px 30px rgba(0,0,0,0.1)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "translateY(0)";
//               e.currentTarget.style.boxShadow =
//                 "0 6px 25px rgba(0,0,0,0.06)";
//             }}
//           >
//             <div>
//               <div style={styles.airline}>{f.airline}</div>
//               <div style={styles.route}>
//                 {f.from} → {f.to}
//               </div>
//               <div style={styles.time}>
//                 {f.time} | <span style={styles.date}>{f.date}</span>
//               </div>
//             </div>

//             <div style={{ textAlign: "center" }}>
//               <div style={styles.duration}>{f.duration}</div>
//               <div style={styles.nonStop}>Non-stop</div>
//             </div>

//             <div style={{ textAlign: "right" }}>
//               <div style={styles.price}>{f.price}</div>
//               <button
//                 style={styles.selectBtn}
//                 onClick={() => navigate("/seats", { state: { flight: f } })}
//               >
//                 Select
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// const styles = {
//   card: {
//     background: "white",
//     padding: "30px",
//     borderRadius: "24px",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: "20px",
//     transition: "all 0.25s ease",
//     boxShadow: "0 6px 25px rgba(0,0,0,0.06)",
//   },
//   airline: { fontSize: "18px", fontWeight: "800" },
//   route: { fontSize: "14px", marginTop: "4px" },
//   time: { fontSize: "13px", color: "#5f6368", marginTop: "4px" },
//   date: { fontWeight: "600", color: "#1a73e8", marginLeft: "6px" },
//   duration: { fontWeight: "700" },
//   nonStop: { fontSize: "12px", color: "#1a73e8" },
//   price: { fontSize: "24px", fontWeight: "800", color: "#1a73e8" },
//   selectBtn: {
//     background: "#1a73e8",
//     color: "white",
//     border: "none",
//     padding: "10px 28px",
//     borderRadius: "10px",
//     marginTop: "10px",
//     fontWeight: "700",
//     cursor: "pointer",
//   },
// };

// export default Results;











import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import BackButton from "./BackButton";


const Results = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state || {};


  const query =
    new URLSearchParams(location.search)
      .get("query")
      ?.toLowerCase() || "";

  const flights = [
    {
      id: 1,
      airline: "IndiGo",
      from: "Delhi",
      to: "Mumbai",
      depart: "06:00",
      arrive: "08:10",
      price: 6200,
      duration: "2h 10m",
      date: "15 Jan 2026",
      tag: "Best Price",
    },
    {
      id: 2,
      airline: "Air India",
      from: "Delhi",
      to: "Bangalore",
      depart: "07:30",
      arrive: "10:15",
      price: 8800,
      duration: "2h 45m",
      date: "16 Jan 2026",
      tag: "Popular",
    },
    {
      id: 3,
      airline: "Vistara",
      from: "Mumbai",
      to: "Delhi",
      depart: "09:00",
      arrive: "11:05",
      price: 7400,
      duration: "2h 05m",
      date: "17 Jan 2026",
    },

    ...Array.from({ length: 60 }, (_, i) => ({
      id: i + 4,
      airline: ["IndiGo", "Air India", "Vistara", "SpiceJet", "Akasa Air"][i % 5],
      from: ["Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai"][i % 5],
      to: ["Goa", "Pune", "Kolkata", "Jaipur", "Ahmedabad"][i % 5],
      depart: `${6 + (i % 12)}:00`,
      arrive: `${8 + (i % 12)}:15`,
      price: 4200 + (i % 8) * 700,
      duration: `${1 + (i % 3)}h ${10 + (i % 50)}m`,
      date: `Jan ${(i % 28) + 1}, 2026`,
    })),
  ];

  const filtered = flights.filter((f) =>
    `${f.airline} ${f.from} ${f.to}`.toLowerCase().includes(query)
  );

  const flightsToShow = flights.filter((f) => {
  if (!state.origin || !state.destination) return true;
  return (
    f.from.toLowerCase() === state.origin.toLowerCase() &&
    f.to.toLowerCase() === state.destination.toLowerCase()
  );
});


const getFinalPrice = (price) => {
  if (state.from === "offer" && state.discount) {
    const discountValue = parseInt(state.discount);
    return price - discountValue;
  }
  return price;
};


  return (
    <div className="results-page">
      <Navbar />
      <BackButton />
      <div className="results-container">
        <h2>{query ? `Flights for "${query}"` : "Available Flights"}</h2>

        {flightsToShow.map((f) => (
          <div className="flight-card" key={f.id}>
            {/* Airline */}
            <div className="airline">
              <div className="logo">✈️</div>
              {state.from === "offer" && (
  <span className="tag">Offer Applied</span>
)}

              <div>
                <strong>{f.airline}</strong>
                {f.tag && <span className="tag">{f.tag}</span>}
              </div>
            </div>

            {/* Route */}
            <div className="route">
              <div>
                <h4>{f.depart}</h4>
                <p>{f.from}</p>
              </div>

              <div className="timeline">
                <span>{f.duration}</span>
                <div className="line"></div>
                <small>Non-stop</small>
              </div>

              <div>
                <h4>{f.arrive}</h4>
                <p>{f.to}</p>
              </div>
            </div>

            {/* Price */}
            <div className="price-box">
              <div className="price">₹{getFinalPrice(f.price).toLocaleString()}</div>
              <div className="date">{f.date}</div>
              <button
  onClick={() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login to book flights ✈️");
      navigate("/login");
      return;
    }

    navigate("/seats", { state: { flight: f } });
  }}
>
  Select
</button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .results-page {
          background: #f4f7ff;
          min-height: 100vh;
        }

        .results-container {
          max-width: 1100px;
          margin: 40px auto;
          padding: 0 16px;
        }

        .results-container h2 {
          font-size: 28px;
          font-weight: 900;
          margin-bottom: 30px;
        }

        .flight-card {
          background: #fff;
          border-radius: 20px;
          padding: 26px;
          display: grid;
          grid-template-columns: 1.4fr 2.8fr 1.2fr;
          align-items: center;
          gap: 24px;
          margin-bottom: 20px;
          box-shadow: 0 12px 35px rgba(0,0,0,0.08);
          transition: all 0.3s ease;
        }

        .flight-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 25px 60px rgba(11,94,215,0.18);
        }

        .airline {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo {
          width: 42px;
          height: 42px;
          background: #eef4ff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }

        .tag {
          display: inline-block;
          background: #e8f0fe;
          color: #0b5ed7;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 20px;
          margin-left: 8px;
        }

        .route {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .route h4 {
          font-size: 18px;
          font-weight: 900;
        }

        .route p {
          font-size: 13px;
          color: #666;
        }

        .timeline {
          text-align: center;
          flex: 1;
          margin: 0 20px;
        }

        .timeline span {
          font-size: 13px;
          font-weight: 700;
          color: #0b5ed7;
        }

        .line {
          height: 2px;
          background: linear-gradient(90deg,#0b5ed7,#84b5ff);
          margin: 6px 0;
        }

        .timeline small {
          font-size: 12px;
          color: #0b5ed7;
          font-weight: 700;
        }

        .price-box {
          text-align: right;
        }

        .price {
          font-size: 28px;
          font-weight: 900;
          color: #0b5ed7;
        }

        .date {
          font-size: 12px;
          color: #666;
          margin-bottom: 12px;
        }

        .price-box button {
          background: linear-gradient(135deg,#0b5ed7,#084298);
          color: white;
          border: none;
          padding: 10px 30px;
          border-radius: 12px;
          font-weight: 800;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .flight-card {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .price-box {
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Results;
