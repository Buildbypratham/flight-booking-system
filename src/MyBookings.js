// import React, { useEffect, useState } from "react";

// const defaultPastFlights = [
//   {
//     id: "AI-204",
//     from: "Mumbai (BOM)",
//     to: "Delhi (DEL)",
//     date: "12 Jan 2025",
//     time: "08:30 AM",
//     airline: "Air India",
//     seat: "12A",
//     status: "Completed",
//   },
//   {
//     id: "6E-118",
//     from: "Delhi (DEL)",
//     to: "Bengaluru (BLR)",
//     date: "28 Dec 2024",
//     time: "06:15 PM",
//     airline: "IndiGo",
//     seat: "18C",
//     status: "Completed",
//   },
//   {
//     id: "UK-845",
//     from: "Mumbai (BOM)",
//     to: "Goa (GOI)",
//     date: "05 Nov 2024",
//     time: "09:00 AM",
//     airline: "Vistara",
//     seat: "6F",
//     status: "Completed",
//   },
//   {
//     id: "SG-412",
//     from: "Pune (PNQ)",
//     to: "Hyderabad (HYD)",
//     date: "18 Oct 2024",
//     time: "02:20 PM",
//     airline: "SpiceJet",
//     seat: "14B",
//     status: "Completed",
//   },
//    {
//     id: "EK-501",
//     from: "Dubai (DXB)",
//     to: "Mumbai (BOM)",
//     date: "10 Aug 2024",
//     time: "01:30 AM",
//     airline: "Emirates",
//     seat: "30A",
//     status: "Completed",
//   },
//   {
//     id: "6E-902",
//     from: "Mumbai (BOM)",
//     to: "Chennai (MAA)",
//     date: "19 Jul 2024",
//     time: "07:10 AM",
//     airline: "IndiGo",
//     seat: "16D",
//     status: "Completed",
//   },
//   {
//     id: "UK-998",
//     from: "Bengaluru (BLR)",
//     to: "Kolkata (CCU)",
//     date: "22 Jun 2024",
//     time: "05:50 PM",
//     airline: "Vistara",
//     seat: "10A",
//     status: "Completed",
//   },
//   {
//     id: "AI-121",
//     from: "Delhi (DEL)",
//     to: "Amritsar (ATQ)",
//     date: "11 May 2024",
//     time: "11:00 AM",
//     airline: "Air India",
//     seat: "9C",
//     status: "Completed",
//   },
//   {
//     id: "SG-305",
//     from: "Jaipur (JAI)",
//     to: "Mumbai (BOM)",
//     date: "03 Apr 2024",
//     time: "04:40 PM",
//     airline: "SpiceJet",
//     seat: "20E",
//     status: "Completed",
//   },
// ];

// const MyBookings = () => {
//   const [currentFlights, setCurrentFlights] = useState([]);
//   const [pastFlights, setPastFlights] = useState(defaultPastFlights);

//   // Load booked flights from localStorage
//   useEffect(() => {
//     const stored = JSON.parse(localStorage.getItem("bookedFlights")) || [];
//     setCurrentFlights(stored);
//   }, []);

//   return (
//     <div className="my-bookings">
//       <h1>My Bookings</h1>

//       {/* CURRENT / UPCOMING */}
//       <section>
//         <h2>Current & Upcoming Flights</h2>

//         {currentFlights.length === 0 ? (
//           <p className="empty">No active bookings</p>
//         ) : (
//           <div className="grid">
//             {currentFlights.map((flight, index) => (
//               <div key={index} className="card active">
//                 <div className="top">
//                   <strong>{flight.airline}</strong>
//                   <span
//                     className={
//                       flight.status === "Confirmed"
//                         ? "confirmed"
//                         : "waiting"
//                     }
//                   >
//                     {flight.status}
//                   </span>
//                 </div>

//                 <div className="route">
//                   {flight.from} → {flight.to}
//                 </div>

//                 <div className="details">
//                   <span>📅 {flight.date}</span>
//                   <span>⏰ {flight.time}</span>
//                   <span>💺 {flight.seat || "Auto-Assign"}</span>
//                   <span>✈️ {flight.id}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>

//       {/* PAST FLIGHTS */}
//       <section className="past">
//         <h2>Past Trips</h2>

//         <div className="grid">
//           {pastFlights.map((flight) => (
//             <div key={flight.id} className="card">
//               <div className="top">
//                 <strong>{flight.airline}</strong>
//                 <span className="completed">Completed</span>
//               </div>

//               <div className="route">
//                 {flight.from} → {flight.to}
//               </div>

//               <div className="details">
//                 <span>📅 {flight.date}</span>
//                 <span>⏰ {flight.time}</span>
//                 <span>💺 {flight.seat}</span>
//                 <span>✈️ {flight.id}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       <style>{`
//         .my-bookings {
//           padding: 50px 8%;
//           background: #f5f7fa;
//           min-height: 100vh;
//           font-family: Arial, sans-serif;
//         }

//         h1 {
//           margin-bottom: 25px;
//         }

//         section {
//           margin-bottom: 50px;
//         }

//         h2 {
//           margin-bottom: 15px;
//           font-size: 1.3rem;
//         }

//         .empty {
//           color: #777;
//         }

//         .grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//           gap: 18px;
//         }

//         .card {
//           background: #fff;
//           padding: 18px;
//           border-radius: 10px;
//           box-shadow: 0 6px 18px rgba(0,0,0,0.08);
//         }

//         .card.active {
//           border-left: 4px solid #0b5ed7;
//         }

//         .top {
//           display: flex;
//           justify-content: space-between;
//           margin-bottom: 8px;
//         }

//         .route {
//           font-size: 1.05rem;
//           margin-bottom: 10px;
//         }

//         .details {
//           font-size: 0.85rem;
//           display: flex;
//           flex-wrap: wrap;
//           gap: 10px;
//           color: #444;
//         }

//         .confirmed {
//           color: green;
//           font-weight: bold;
//         }

//         .waiting {
//           color: orange;
//           font-weight: bold;
//         }

//         .completed {
//           color: #555;
//           font-weight: bold;
//         }

//         .past {
//           border-top: 1px solid #ddd;
//           padding-top: 30px;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default MyBookings;












import React, { useEffect, useState } from "react";
import BackButton from "./BackButton";

const defaultPastFlights = [
  {
    id: "AI-204",
    from: "Mumbai (BOM)",
    to: "Delhi (DEL)",
    date: "12 Jan 2025",
    time: "08:30 AM",
    airline: "Air India",
    seat: "12A",
    status: "Completed",
  },
  {
    id: "6E-118",
    from: "Delhi (DEL)",
    to: "Bengaluru (BLR)",
    date: "28 Dec 2024",
    time: "06:15 PM",
    airline: "IndiGo",
    seat: "18C",
    status: "Completed",
  },
  {
    id: "UK-845",
    from: "Mumbai (BOM)",
    to: "Goa (GOI)",
    date: "05 Nov 2024",
    time: "09:00 AM",
    airline: "Vistara",
    seat: "6F",
    status: "Completed",
  },
];

const MyBookings = () => {
  const [currentFlights, setCurrentFlights] = useState([]);
  const [pastFlights] = useState(defaultPastFlights);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("bookedFlights")) || [];
    setCurrentFlights(stored);
  }, []);

  return (
    <div className="my-bookings">
        <BackButton />
      <header className="page-header">
        <h1>My Trips</h1>
        <p>Manage your upcoming flights and view past journeys</p>
      </header>

      {/* UPCOMING */}
      <section className="section">
        <h2>Upcoming Flights</h2>

        {currentFlights.length === 0 ? (
          <div className="empty-state">
            ✈️ No upcoming bookings
          </div>
        ) : (
          <div className="cards">
            {currentFlights.map((f, i) => (
              <div key={i} className="trip-card upcoming">
                <div className="card-header">
                  <span className="airline">{f.airline}</span>
                  <span className={`status ${f.status === "Confirmed" ? "ok" : "wait"}`}>
                    {f.status}
                  </span>
                </div>

                <div className="route-line">
                  <span>{f.from}</span>
                  <span className="plane">✈️</span>
                  <span>{f.to}</span>
                </div>

                <div className="meta">
                  <div>📅 {f.date}</div>
                  <div>⏰ {f.time}</div>
                  <div>💺 {f.seat || "Auto Assign"}</div>
                  <div>🆔 {f.id}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* PAST */}
    
      <section className="section past">
        <h2>Past Trips</h2>

        <div className="cards">
          {pastFlights.map((f) => (
            <div key={f.id} className="trip-card">
              <div className="card-header">
                <span className="airline">{f.airline}</span>
                <span className="status done">Completed</span>
              </div>

              <div className="route-line muted">
                <span>{f.from}</span>
                <span className="plane">✈️</span>
                <span>{f.to}</span>
              </div>

              <div className="meta">
                <div>📅 {f.date}</div>
                <div>⏰ {f.time}</div>
                <div>💺 {f.seat}</div>
                <div>🆔 {f.id}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .my-bookings {
          background: linear-gradient(180deg, #f4f7fb, #ffffff);
          min-height: 100vh;
          padding: 50px 8%;
          font-family: "Poppins", sans-serif;
        }

        .page-header h1 {
          font-size: 2rem;
          margin-bottom: 6px;
        }

        .page-header p {
          color: #6b7280;
          margin-bottom: 35px;
        }

        .section {
          margin-bottom: 50px;
        }

        .section h2 {
          margin-bottom: 18px;
          font-size: 1.4rem;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 22px;
        }

        .trip-card {
          background: #fff;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 14px 35px rgba(0,0,0,0.08);
          transition: transform 0.3s ease;
        }

        .trip-card:hover {
          transform: translateY(-6px);
        }

        .trip-card.upcoming {
          border-left: 5px solid #2563eb;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .airline {
          font-weight: 600;
          font-size: 1rem;
        }

        .status {
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .status.ok {
          background: #e6f9ef;
          color: #047857;
        }

        .status.wait {
          background: #fff4e5;
          color: #b45309;
        }

        .status.done {
          background: #f1f5f9;
          color: #475569;
        }

        .route-line {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 1.05rem;
          font-weight: 600;
          margin-bottom: 16px;
          color: #111827;
        }

        .route-line.muted {
          color: #4b5563;
        }

        .plane {
          font-size: 1.1rem;
          opacity: 0.7;
        }

        .meta {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          font-size: 0.85rem;
          color: #374151;
        }

        .empty-state {
          background: #fff;
          padding: 40px;
          border-radius: 16px;
          text-align: center;
          color: #6b7280;
          box-shadow: 0 10px 28px rgba(0,0,0,0.06);
        }

        .past {
          border-top: 1px dashed #d1d5db;
          padding-top: 40px;
        }
      `}</style>
    </div>
  );
};

export default MyBookings;
