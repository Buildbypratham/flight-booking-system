// import React, { useState } from "react";

// const ManageBooking = () => {
//   // Sample premium user data
//   const [premiumUser] = useState({
//     name: "John Doe",
//     status: "Gold",
//     points: 15250,
//     expiry: "31 Dec 2026",
//   });

//   // Sample bookings (mock)
//   const [bookings, setBookings] = useState([
//     {
//       pnr: "AB1234",
//       passenger: "John Doe",
//       airline: "Air India",
//       from: "Mumbai",
//       to: "Delhi",
//       date: "2026-01-15",
//       time: "06:00 - 08:10",
//       seat: "12A",
//       class: "Economy",
//       price: "$120",
//       status: "Confirmed",
//     },
//     {
//       pnr: "CD5678",
//       passenger: "John Doe",
//       airline: "IndiGo",
//       from: "Bangalore",
//       to: "Chennai",
//       date: "2026-01-20",
//       time: "10:00 - 12:15",
//       seat: "3C",
//       class: "Business",
//       price: "$250",
//       status: "Confirmed",
//     },
//   ]);

//   const [searchPNR, setSearchPNR] = useState("");
//   const [searchLastName, setSearchLastName] = useState("");
//   const [filteredBookings, setFilteredBookings] = useState(bookings);

//   // Handle search by PNR + Last Name
//   const handleSearch = (e) => {
//     e.preventDefault();
//     const filtered = bookings.filter(
//       (b) =>
//         b.pnr.toLowerCase() === searchPNR.toLowerCase() &&
//         b.passenger.toLowerCase().includes(searchLastName.toLowerCase())
//     );
//     setFilteredBookings(filtered);
//   };

//   // Booking actions
//   const handleChangeFlight = (pnr) => alert(`Change flight for PNR: ${pnr}`);
//   const handleCancel = (pnr) => alert(`Cancel booking for PNR: ${pnr}`);
//   const handleCheckIn = (pnr) => alert(`Check-in for PNR: ${pnr}`);
//   const handleUpgrade = (pnr) => alert(`Upgrade booking for PNR: ${pnr}`);
//   const handleRedeemPoints = (pnr) => alert(`Redeem points for PNR: ${pnr}`);

//   return (
//     <div className="manage-booking">
//       <h2>Manage Your Booking</h2>

//       {/* Premium Membership Info */}
//       <div className="premium-card">
//         <h3>🏅 Premium Member: {premiumUser.status}</h3>
//         <p>Name: {premiumUser.name}</p>
//         <p>Points: {premiumUser.points}</p>
//         <p>Expiry: {premiumUser.expiry}</p>
//       </div>

//       {/* Booking Lookup Form */}
//       <form onSubmit={handleSearch} className="search-form">
//         <input
//           type="text"
//           placeholder="Booking PNR"
//           value={searchPNR}
//           onChange={(e) => setSearchPNR(e.target.value)}
//           required
//         />
//         <input
//           type="text"
//           placeholder="Last Name"
//           value={searchLastName}
//           onChange={(e) => setSearchLastName(e.target.value)}
//           required
//         />
//         <button type="submit">Retrieve Booking</button>
//       </form>

//       {/* Booking Cards */}
//       <div className="bookings-list">
//         {filteredBookings.length === 0 ? (
//           <p>No bookings found. Check your PNR or Last Name.</p>
//         ) : (
//           filteredBookings.map((b, idx) => (
//             <div key={idx} className="booking-card">
//               <div>
//                 <strong>{b.airline}</strong>
//                 <p>
//                   {b.from} → {b.to} | {b.date} | {b.time}
//                 </p>
//                 <p>Passenger: {b.passenger}</p>
//                 <p>Seat: {b.seat} | Class: {b.class}</p>
//                 <p>Price: {b.price}</p>
//                 <p>Status: {b.status}</p>
//                 {premiumUser.status && (
//                   <p className="premium-benefits">
//                     Premium Benefits: Priority Boarding, Extra Baggage
//                   </p>
//                 )}
//               </div>

//               <div className="actions">
//                 <button onClick={() => handleChangeFlight(b.pnr)}>Change Flight</button>
//                 <button onClick={() => handleCancel(b.pnr)}>Cancel</button>
//                 <button onClick={() => handleCheckIn(b.pnr)}>Check-in</button>
//                 <button onClick={() => handleUpgrade(b.pnr)}>Upgrade Seat</button>
//                 <button onClick={() => handleRedeemPoints(b.pnr)}>Redeem Points</button>
//               </div>
//             </div>
//           ))
//         )}
//       </div>

//       {/* CSS */}
//       <style>{`
//         .manage-booking {
//           max-width: 900px;
//           margin: 40px auto;
//           padding: 25px;
//           background: #f8f9ff;
//           border-radius: 12px;
//           font-family: Arial, sans-serif;
//         }
//         h2 { text-align: center; color: #1a73e8; margin-bottom: 25px; }
//         .premium-card {
//           background: #1a73e8;
//           color: white;
//           padding: 20px;
//           border-radius: 12px;
//           margin-bottom: 30px;
//         }
//         .premium-card h3 { margin-bottom: 10px; }
//         .search-form {
//           display: flex;
//           gap: 10px;
//           margin-bottom: 25px;
//           flex-wrap: wrap;
//         }
//         .search-form input {
//           flex: 1;
//           padding: 12px 15px;
//           border-radius: 8px;
//           border: 1px solid #ccc;
//           font-size: 1rem;
//         }
//         .search-form button {
//           padding: 12px 20px;
//           border: none;
//           background-color: #1a73e8;
//           color: white;
//           border-radius: 8px;
//           cursor: pointer;
//           transition: background 0.3s;
//         }
//         .search-form button:hover {
//           background-color: #1666c1;
//         }
//         .bookings-list { display: flex; flex-direction: column; gap: 20px; }
//         .booking-card {
//           background: white;
//           padding: 20px;
//           border-radius: 12px;
//           display: flex;
//           justify-content: space-between;
//           align-items: flex-start;
//           box-shadow: 0 6px 20px rgba(0,0,0,0.05);
//           transition: transform 0.2s;
//         }
//         .booking-card:hover { transform: translateY(-2px); }
//         .actions { display: flex; flex-direction: column; gap: 8px; margin-top: 10px; }
//         .actions button {
//           padding: 8px 12px;
//           border-radius: 8px;
//           border: none;
//           background: #1a73e8;
//           color: white;
//           font-weight: 600;
//           cursor: pointer;
//           transition: background 0.3s;
//         }
//         .actions button:hover { background: #1666c1; }
//         .premium-benefits { color: #1a73e8; font-weight: bold; margin-top: 5px; }
//         @media(max-width: 700px) {
//           .booking-card { flex-direction: column; align-items: flex-start; }
//           .actions { flex-direction: row; flex-wrap: wrap; gap: 10px; margin-top: 15px; }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ManageBooking;












// import React, { useState, useEffect, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "./Navbar";
// import { PremiumContext } from "./PremiumContext"; // Context to track login & premium

// const ManageBooking = () => {
//   const navigate = useNavigate();
//   const { user, premiumUser } = useContext(PremiumContext);

//   // Mock bookings
//   const [bookings, setBookings] = useState([
//     {
//       id: 1,
//       airline: "IndiGo",
//       from: "Mumbai",
//       to: "Delhi",
//       date: "2026-01-15",
//       time: "06:00 - 08:10",
//       price: "$120",
//       duration: "2h 10m",
//       seat: "12A",
//       premium: true,
//     },
//     {
//       id: 2,
//       airline: "Air India",
//       from: "Bangalore",
//       to: "Chennai",
//       date: "2026-01-16",
//       time: "09:00 - 11:15",
//       price: "$150",
//       duration: "2h 15m",
//       seat: "7C",
//       premium: false,
//     },
//   ]);

//   const handleUpgrade = () => {
//     alert("Redirecting to Premium Membership signup...");
//     navigate("/premium");
//   };

//   const handleCancel = (id) => {
//     if (window.confirm("Are you sure you want to cancel this booking?")) {
//       setBookings(bookings.filter((b) => b.id !== id));
//     }
//   };

//   return (
//     <div style={{ background: "#f8f9ff", minHeight: "100vh" }}>
//       <Navbar />

//       <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "0 20px" }}>
//         <h2 style={{ marginBottom: "20px", fontWeight: "800", fontSize: "2rem" }}>
//           Manage Your Bookings
//         </h2>

//         {/* Show premium signup if not logged in */}
//         {!user && (
//           <div style={styles.premiumPrompt}>
//             <h3 style={{ marginBottom: "10px" }}>Get Premium Membership</h3>
//             <p>Upgrade to Premium to enjoy perks like priority seat selection, free upgrades, and exclusive offers!</p>
//             <button style={styles.upgradeBtn} onClick={handleUpgrade}>
//               Upgrade to Premium
//             </button>
//           </div>
//         )}

//         {/* Show bookings if logged in */}
//         {user && bookings.length === 0 && (
//           <div style={styles.noBookings}>You have no active bookings.</div>
//         )}

//         {user && bookings.length > 0 && (
//           <div style={styles.bookingsContainer}>
//             {bookings.map((b) => (
//               <div key={b.id} style={styles.bookingCard}>
//                 <div style={{ flex: 1 }}>
//                   <div style={styles.airline}>
//                     {b.airline}{" "}
//                     {b.premium && (
//                       <span style={styles.premiumBadge}>Premium</span>
//                     )}
//                   </div>
//                   <div style={styles.route}>
//                     {b.from} → {b.to}
//                   </div>
//                   <div style={styles.dateTime}>
//                     {b.date} | {b.time}
//                   </div>
//                   <div style={styles.seat}>Seat: {b.seat}</div>
//                 </div>

//                 <div style={{ textAlign: "right" }}>
//                   <div style={styles.price}>{b.price}</div>
//                   <div style={{ marginTop: "10px" }}>
//                     <button
//                       style={styles.cancelBtn}
//                       onClick={() => handleCancel(b.id)}
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       <style>{`
//         /* Scrollbar for bookings container */
//         ::-webkit-scrollbar {
//           width: 8px;
//         }
//         ::-webkit-scrollbar-track {
//           background: #f1f1f1;
//         }
//         ::-webkit-scrollbar-thumb {
//           background: #888;
//           border-radius: 4px;
//         }
//         ::-webkit-scrollbar-thumb:hover {
//           background: #555;
//         }
//       `}</style>
//     </div>
//   );
// };

// const styles = {
//   premiumPrompt: {
//     background: "#fff7e6",
//     borderLeft: "6px solid #FFD700",
//     padding: "20px",
//     borderRadius: "12px",
//     marginBottom: "30px",
//     boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
//   },
//   upgradeBtn: {
//     marginTop: "12px",
//     background: "#FFD700",
//     color: "#fff",
//     padding: "10px 22px",
//     borderRadius: "8px",
//     border: "none",
//     fontWeight: 700,
//     cursor: "pointer",
//     transition: "all 0.2s",
//   },
//   bookingsContainer: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "20px",
//   },
//   bookingCard: {
//     display: "flex",
//     justifyContent: "space-between",
//     background: "#fff",
//     padding: "20px",
//     borderRadius: "16px",
//     boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
//     transition: "transform 0.2s, box-shadow 0.2s",
//   },
//   airline: { fontSize: "18px", fontWeight: "800" },
//   premiumBadge: {
//     background: "#FFD700",
//     color: "#fff",
//     padding: "2px 8px",
//     borderRadius: "6px",
//     fontSize: "12px",
//     marginLeft: "10px",
//     fontWeight: 600,
//   },
//   route: { fontSize: "14px", marginTop: "4px" },
//   dateTime: { fontSize: "13px", color: "#5f6368", marginTop: "4px" },
//   seat: { fontSize: "14px", marginTop: "6px", fontWeight: 500 },
//   price: { fontSize: "20px", fontWeight: 800, color: "#1a73e8" },
//   cancelBtn: {
//     background: "#e53935",
//     color: "#fff",
//     border: "none",
//     padding: "8px 16px",
//     borderRadius: "8px",
//     fontWeight: 600,
//     cursor: "pointer",
//     transition: "all 0.2s",
//   },
//   noBookings: {
//     padding: "20px",
//     background: "#fff",
//     borderRadius: "12px",
//     textAlign: "center",
//     boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
//     fontWeight: 600,
//   },
// };

// export default ManageBooking;















import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { PremiumContext } from "./PremiumContext";
import BackButton from "./BackButton";

const ManageBooking = () => {
  const navigate = useNavigate();
  const { user, premiumUser } = useContext(PremiumContext);

  const [bookings, setBookings] = useState([
    {
      id: 1,
      airline: "IndiGo",
      from: "Mumbai",
      to: "Delhi",
      date: "2026-01-15",
      time: "06:00 - 08:10",
      duration: "2h 10m",
      seat: "12A",
      cabin: "Economy",
      price: "₹5,200",
      premium: false,
    },
    {
      id: 2,
      airline: "Air India",
      from: "Bangalore",
      to: "Chennai",
      date: "2026-01-16",
      time: "09:00 - 11:15",
      duration: "2h 15m",
      seat: "3C",
      cabin: "Business",
      price: "₹12,800",
      premium: true,
    },
  ]);

  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      setBookings(bookings.filter((b) => b.id !== id));
    }
  };

  const handleUpgrade = (booking) => {
    if (!premiumUser) {
      navigate("/premium");
    } else {
      navigate(`/upgrade/${booking.id}`, { state: booking });
    }
  };

  const handleSeatChange = (booking) => {
    navigate("/seat-selection", { state: booking });
  };

  return (
    <div style={{ background: "#f4f7ff", minHeight: "100vh" }}>
      <Navbar />
      <BackButton />

      <div style={styles.container}>
        <h2 style={styles.heading}>Manage Booking</h2>

        {!user && (
          <div style={styles.loginPrompt}>
            Please login to manage your bookings.
          </div>
        )}

        {user && bookings.length === 0 && (
          <div style={styles.noBookings}>No active bookings found.</div>
        )}

        {user &&
          bookings.map((b) => (
            <div key={b.id} style={styles.card}>
              {/* LEFT */}
              <div style={styles.left}>
                <div style={styles.airline}>
                  {b.airline}
                  {b.premium && <span style={styles.premium}>Premium</span>}
                </div>

                <div style={styles.route}>
                  {b.from} → {b.to}
                </div>

                <div style={styles.meta}>
                  {b.date} | {b.time} | {b.duration}
                </div>

                <div style={styles.seat}>
                  Seat: <b>{b.seat}</b> · {b.cabin}
                </div>
              </div>

              {/* RIGHT */}
              <div style={styles.right}>
                <div style={styles.price}>{b.price}</div>

                <div style={styles.actions}>
                  <button
                    style={styles.secondaryBtn}
                    onClick={() => handleSeatChange(b)}
                  >
                    Change Seat
                  </button>

                  {b.cabin === "Economy" && (
                    <button
                      style={styles.upgradeBtn}
                      onClick={() => handleUpgrade(b)}
                    >
                      Upgrade ✨
                    </button>
                  )}

                  <button
                    style={styles.cancelBtn}
                    onClick={() => handleCancel(b.id)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "1100px",
    margin: "40px auto",
    padding: "0 20px",
  },
  heading: {
    fontSize: "2.2rem",
    fontWeight: 800,
    marginBottom: "30px",
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    background: "#fff",
    padding: "22px",
    borderRadius: "18px",
    marginBottom: "22px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  left: { flex: 1 },
  right: { textAlign: "right" },
  airline: {
    fontSize: "20px",
    fontWeight: 800,
  },
  premium: {
    marginLeft: "10px",
    background: "#ffd700",
    padding: "3px 10px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: 700,
  },
  route: {
    fontSize: "16px",
    marginTop: "6px",
    fontWeight: 600,
  },
  meta: {
    fontSize: "13px",
    color: "#5f6368",
    marginTop: "6px",
  },
  seat: {
    marginTop: "8px",
    fontSize: "14px",
  },
  price: {
    fontSize: "22px",
    fontWeight: 800,
    color: "#1a73e8",
  },
  actions: {
    marginTop: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  upgradeBtn: {
    background: "linear-gradient(135deg,#ffb703,#fb8500)",
    border: "none",
    padding: "10px",
    borderRadius: "10px",
    fontWeight: 700,
    cursor: "pointer",
    color: "#fff",
  },
  secondaryBtn: {
    background: "#e8f0fe",
    border: "none",
    padding: "10px",
    borderRadius: "10px",
    fontWeight: 600,
    cursor: "pointer",
  },
  cancelBtn: {
    background: "#e53935",
    border: "none",
    padding: "10px",
    borderRadius: "10px",
    fontWeight: 600,
    cursor: "pointer",
    color: "#fff",
  },
  noBookings: {
    background: "#fff",
    padding: "30px",
    borderRadius: "14px",
    textAlign: "center",
    fontWeight: 600,
  },
  loginPrompt: {
    background: "#fff3cd",
    padding: "20px",
    borderRadius: "12px",
    fontWeight: 600,
  },
};

export default ManageBooking;
