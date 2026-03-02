// import React, { useState } from 'react';
// import Navbar from './Navbar';

// const SeatSelection = () => {
//   const [selected, setSelected] = useState(null);
//   const rows = [1, 2, 3, 4, 5, 6, 7, 8];
//   const seats = ['A', 'B', 'C', 'D'];

//   return (
//     <div style={styles.page}>
//       <Navbar />
//       <div style={styles.container}>
//         <div style={styles.header}>
//           <h2 style={styles.title}>Select Your Seat</h2>
//           <p style={styles.subtitle}>Flight SB-102 • Economy Class</p>
//         </div>

//         <div style={styles.planeBody}>
//           <div style={styles.cockpit}></div>
//           <div style={styles.cabin}>
//             {rows.map(r => (
//               <div key={r} style={styles.row}>
//                 <span style={styles.rowNum}>{r}</span>
//                 {seats.map((s, i) => (
//                   <React.Fragment key={s}>
//                     <div 
//                       onClick={() => setSelected(r+s)}
//                       style={{
//                         ...styles.seat,
//                         background: selected === r+s ? '#1a73e8' : '#fff',
//                         color: selected === r+s ? '#fff' : '#1c1e21',
//                         borderColor: selected === r+s ? '#1a73e8' : '#e0e0e0'
//                       }}
//                     >
//                       {s}
//                     </div>
//                     {i === 1 && <div style={styles.aisle}></div>}
//                   </React.Fragment>
//                 ))}
//               </div>
//             ))}
//           </div>
//         </div>

//         <div style={styles.footerCard}>
//           <div style={styles.footerFlex}>
//             <div>
//               <span style={styles.label}>Selected Seat</span>
//               <div style={styles.val}>{selected || 'Not Selected'}</div>
//             </div>
//             <button 
//               disabled={!selected}
//               style={{...styles.btn, opacity: selected ? 1 : 0.5}}
//               onClick={() => window.location.href='/checkout'}
//             >
//               Confirm & Continue
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   page: { background: '#f0f2f5', minHeight: '100vh', fontFamily: 'Plus Jakarta Sans, sans-serif' },
//   container: { maxWidth: '800px', margin: '0 auto', padding: '40px 20px' },
//   header: { textAlign: 'center', marginBottom: '40px' },
//   title: { fontSize: '32px', fontWeight: '800', color: '#1c1e21' },
//   subtitle: { color: '#5f6368', fontWeight: '500' },
//   planeBody: { background: 'white', padding: '60px 40px', borderRadius: '100px 100px 40px 40px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', textAlign: 'center' },
//   cockpit: { height: '60px', width: '120px', background: '#e8eaed', margin: '0 auto 40px', borderRadius: '40px 40px 10px 10px' },
//   row: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginBottom: '15px' },
//   rowNum: { width: '30px', fontSize: '12px', fontWeight: '700', color: '#bdc1c6' },
//   seat: { width: '45px', height: '50px', border: '2px solid', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', transition: '0.2s' },
//   aisle: { width: '40px' },
//   footerCard: { position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)', width: '90%', maxWidth: '500px', background: '#1c1e21', padding: '20px 30px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' },
//   footerFlex: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
//   label: { color: '#9aa0a6', fontSize: '12px', fontWeight: '600' },
//   val: { color: 'white', fontSize: '20px', fontWeight: '800' },
//   btn: { background: '#1a73e8', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '14px', fontWeight: '700', cursor: 'pointer' }
// };

// export default SeatSelection;



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "./Navbar";

// const SeatSelectionSVG = () => {
//   const navigate = useNavigate();

//   // Number of passengers (can be dynamic)
//   const [passengerCount, setPassengerCount] = useState(2);
//   const [selectedSeats, setSelectedSeats] = useState({});

//   const passengers = Array.from({ length: passengerCount }, (_, i) => `Passenger ${i + 1}`);

//   const rows = Array.from({ length: 12 }, (_, i) => i + 1);
//   const seats = ["A", "B", "C"];

//   // Already booked seats
//   const bookedSeats = ["1A", "2B", "4C", "7A"];

//   // Seat metadata (price, type, cabin)
//   const seatMeta = (row, seat) => {
//     const isBusiness = row <= 4;
//     const type = seat === "A" ? "Window" : seat === "C" ? "Aisle" : "Middle";
//     let basePrice = type === "Window" ? 1200 : type === "Aisle" ? 1000 : 800;
//     if (isBusiness) basePrice += 2000;
//     if (row <= 2) basePrice += 500;
//     return { type, price: basePrice, cabin: isBusiness ? "Business" : "Economy" };
//   };

//   // Handle seat click
//   const handleSeatClick = (seatId) => {
//     if (bookedSeats.includes(seatId)) return;

//     const updated = { ...selectedSeats };

//     if (updated[seatId]) {
//       // Unselect seat
//       delete updated[seatId];
//     } else {
//       // Assign seat to next passenger without seat
//       const nextPassenger =
//         passengers.find((p) => !Object.values(updated).some((s) => s.passenger === p)) ||
//         `Extra Passenger`;
//       const row = parseInt(seatId);
//       const seatLetter = seatId.slice(-1);
//       const meta = seatMeta(row, seatLetter);

//       updated[seatId] = { passenger: nextPassenger, ...meta };
//     }

//     setSelectedSeats(updated);
//   };

//   // Total price
//   const total = Object.values(selectedSeats).reduce((sum, s) => sum + s.price, 0);

//   return (
//     <div style={{ background: "#f4f6fb", minHeight: "100vh" }}>
//       <Navbar />
//       <div style={styles.container}>
//         <h2>Choose Seats</h2>

//         {/* Input for number of passengers */}
//         <div style={{ marginBottom: "15px" }}>
//           <label>
//             Number of Passengers:{" "}
//             <input
//               type="number"
//               min="1"
//               max="10"
//               value={passengerCount}
//               onChange={(e) => {
//                 const val = Number(e.target.value);
//                 setPassengerCount(val);
//                 setSelectedSeats({}); // reset selection
//               }}
//               style={{ width: "50px", textAlign: "center" }}
//             />
//           </label>
//         </div>

//         <div style={styles.legend}>
//           <span>🪟 Window</span>
//           <span>🟦 Aisle</span>
//           <span>⬜ Middle</span>
//           <span>⬛ Booked</span>
//         </div>

//         {/* Airplane SVG */}
//         <div
//           style={{
//             position: "relative",
//             width: "100%",
//             maxWidth: "500px",
//             margin: "0 auto",
//             height: "700px",
//           }}
//         >
//           <svg
//             width="100%"
//             height="100%"
//             viewBox="0 0 420 700"
//             style={{ position: "absolute", top: 0, left: 0 }}
//           >
//             {/* Plane outline */}
//             <path
//               d="M210 20
//                  C250 60, 250 640, 210 680
//                  C170 640, 170 60, 210 20
//                  Z"
//               fill="#e0e0e0"
//               stroke="#555"
//               strokeWidth="3"
//             />
//             {/* Wings */}
//             <polygon points="70,300 350,300 300,350 120,350" fill="#cfd8dc" stroke="#555" strokeWidth="2"/>
//             {/* Tail */}
//             <polygon points="180,60 240,60 210,20" fill="#cfd8dc" stroke="#555" strokeWidth="2"/>

//             {/* Seats */}
//             {rows.map((row) =>
//               seats.map((seat, sIdx) => {
//                 const seatId = `${row}${seat}`;
//                 const x = sIdx < 2 ? 140 + sIdx * 50 : 250;
//                 const y = 100 + (row - 1) * 50;

//                 const booked = bookedSeats.includes(seatId);
//                 const selected = selectedSeats[seatId];

//                 let color = seat === "A" ? "#ffe082" : seat === "C" ? "#b3e5fc" : "#e0e0e0";
//                 if (selected) color = "#1a73e8";
//                 if (booked) color = "#9e9e9e";

//                 return (
//                   <g
//                     key={seatId}
//                     onClick={() => handleSeatClick(seatId)}
//                     style={{ cursor: booked ? "not-allowed" : "pointer" }}
//                   >
//                     <rect x={x} y={y} width="40" height="40" rx="6" fill={color} stroke="#555" />
//                     <text
//                       x={x + 20}
//                       y={y + 25}
//                       fontSize="12"
//                       textAnchor="middle"
//                       fill={selected ? "#fff" : "#000"}
//                     >
//                       {seat}
//                     </text>
//                   </g>
//                 );
//               })
//             )}
//           </svg>
//         </div>

//         {/* Selected seats summary */}
//         <div style={styles.summary}>
//           {Object.entries(selectedSeats).map(([seat, s]) => (
//             <div key={seat} style={styles.row}>
//               <span>
//                 {s.passenger} • {seat} ({s.cabin})
//               </span>
//               <b>₹{s.price}</b>
//             </div>
//           ))}
//           {Object.keys(selectedSeats).length < passengers.length && (
//             <div style={{ color: "#d32f2f", marginTop: "10px" }}>
//               Select {passengers.length - Object.keys(selectedSeats).length} more seat(s)
//             </div>
//           )}
//           <div style={styles.total}>Total: ₹{total}</div>
//         </div>

//         {/* Continue button */}
//         <button
//           disabled={Object.keys(selectedSeats).length < passengers.length}
//           style={{
//             ...styles.btn,
//             opacity: Object.keys(selectedSeats).length >= passengers.length ? 1 : 0.5,
//           }}
//           onClick={() => navigate("/passengerdetails", { state: { selectedSeats } })}
//         >
//           Continue
//         </button>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   container: { maxWidth: "520px", margin: "30px auto", textAlign: "center" },
//   legend: {
//     display: "flex",
//     justifyContent: "space-around",
//     fontSize: "12px",
//     marginBottom: "10px",
//   },
//   summary: {
//     background: "#fff",
//     padding: "16px",
//     borderRadius: "14px",
//     marginTop: "20px",
//   },
//   row: { display: "flex", justifyContent: "space-between" },
//   total: { fontSize: "18px", fontWeight: "800", marginTop: "10px" },
//   btn: {
//     marginTop: "20px",
//     padding: "14px 30px",
//     background: "#1a73e8",
//     color: "#fff",
//     border: "none",
//     borderRadius: "14px",
//     fontWeight: "700",
//     cursor: "pointer",
//   },
// };

// export default SeatSelectionSVG;





// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "./Navbar";

// const SeatSelectionSVG = () => {
//   const navigate = useNavigate();

//   const [passengerCount, setPassengerCount] = useState(2);
//   const [selectedSeats, setSelectedSeats] = useState({});

//   const passengers = Array.from({ length: passengerCount }, (_, i) => `Passenger ${i + 1}`);

//   const rows = Array.from({ length: 12 }, (_, i) => i + 1);
//   const seats = ["A", "B", "C"];

//   const bookedSeats = ["1A", "2B", "4C", "7A"];

//   const seatMeta = (row, seat) => {
//     const isBusiness = row <= 4;
//     const type = seat === "A" ? "Window" : seat === "C" ? "Aisle" : "Middle";
//     let basePrice = type === "Window" ? 1200 : type === "Aisle" ? 1000 : 800;
//     if (isBusiness) basePrice += 2000;
//     if (row <= 2) basePrice += 500;
//     return { type, price: basePrice, cabin: isBusiness ? "Business" : "Economy" };
//   };

//   const handleSeatClick = (seatId) => {
//     if (bookedSeats.includes(seatId)) return;

//     const updated = { ...selectedSeats };

//     if (updated[seatId]) {
//       delete updated[seatId];
//     } else {
//       const nextPassenger =
//         passengers.find((p) => !Object.values(updated).some((s) => s.passenger === p)) ||
//         `Extra Passenger`;
//       const row = parseInt(seatId);
//       const seatLetter = seatId.slice(-1);
//       const meta = seatMeta(row, seatLetter);

//       updated[seatId] = { passenger: nextPassenger, ...meta };
//     }

//     setSelectedSeats(updated);
//   };

//   const total = Object.values(selectedSeats).reduce((sum, s) => sum + s.price, 0);

//   return (
//     <div style={{ background: "#f4f6fb", minHeight: "100vh" }}>
//       <Navbar />
//       <div style={styles.container}>
//         <h2>Choose Seats</h2>

//         <div style={{ marginBottom: "15px" }}>
//           <label>
//             Number of Passengers:{" "}
//             <input
//               type="number"
//               min="1"
//               max="10"
//               value={passengerCount}
//               onChange={(e) => {
//                 const val = Number(e.target.value);
//                 setPassengerCount(val);
//                 setSelectedSeats({});
//               }}
//               style={{ width: "50px", textAlign: "center" }}
//             />
//           </label>
//         </div>

//         <div style={styles.legend}>
//           <span>🪟 Window</span>
//           <span>🟦 Aisle</span>
//           <span>⬜ Middle</span>
//           <span>⬛ Booked</span>
//         </div>

//         <div
//           style={{
//             position: "relative",
//             width: "100%",
//             maxWidth: "500px",
//             margin: "0 auto",
//             height: "700px",
//           }}
//         >
//           <svg
//             width="100%"
//             height="100%"
//             viewBox="0 0 420 700"
//             style={{ position: "absolute", top: 0, left: 0 }}
//           >
//             {/* Plane fuselage */}
//             <path
//               d="
//                 M210 20
//                 C260 50, 260 650, 210 680
//                 C160 650, 160 50, 210 20
//                 Z
//               "
//               fill="#e0e0e0"
//               stroke="#555"
//               strokeWidth="3"
//             />

//             {/* Wings */}
//             <polygon
//               points="80,300 340,300 300,350 120,350"
//               fill="#cfd8dc"
//               stroke="#555"
//               strokeWidth="2"
//             />

//             {/* Tail */}
//             <polygon
//               points="180,60 240,60 210,20"
//               fill="#cfd8dc"
//               stroke="#555"
//               strokeWidth="2"
//             />

//             {/* Seats aligned inside fuselage */}
//             {rows.map((row) =>
//               seats.map((seat, sIdx) => {
//                 const seatId = `${row}${seat}`;

//                 // Adjust X positions so seats fit inside fuselage
//                 let x;
//                 if (seat === "A") x = 130;
//                 else if (seat === "B") x = 180;
//                 else x = 230;

//                 const y = 100 + (row - 1) * 50;

//                 const booked = bookedSeats.includes(seatId);
//                 const selected = selectedSeats[seatId];

//                 let color = seat === "A" ? "#ffe082" : seat === "C" ? "#b3e5fc" : "#e0e0e0";
//                 if (selected) color = "#1a73e8";
//                 if (booked) color = "#9e9e9e";

//                 return (
//                   <g
//                     key={seatId}
//                     onClick={() => handleSeatClick(seatId)}
//                     style={{ cursor: booked ? "not-allowed" : "pointer" }}
//                   >
//                     <rect x={x} y={y} width="40" height="40" rx="6" fill={color} stroke="#555" />
//                     <text
//                       x={x + 20}
//                       y={y + 25}
//                       fontSize="12"
//                       textAnchor="middle"
//                       fill={selected ? "#fff" : "#000"}
//                     >
//                       {seat}
//                     </text>
//                   </g>
//                 );
//               })
//             )}
//           </svg>
//         </div>

//         <div style={styles.summary}>
//           {Object.entries(selectedSeats).map(([seat, s]) => (
//             <div key={seat} style={styles.row}>
//               <span>
//                 {s.passenger} • {seat} ({s.cabin})
//               </span>
//               <b>₹{s.price}</b>
//             </div>
//           ))}
//           {Object.keys(selectedSeats).length < passengers.length && (
//             <div style={{ color: "#d32f2f", marginTop: "10px" }}>
//               Select {passengers.length - Object.keys(selectedSeats).length} more seat(s)
//             </div>
//           )}
//           <div style={styles.total}>Total: ₹{total}</div>
//         </div>

//         <button
//           disabled={Object.keys(selectedSeats).length < passengers.length}
//           style={{
//             ...styles.btn,
//             opacity: Object.keys(selectedSeats).length >= passengers.length ? 1 : 0.5,
//           }}
//           onClick={() => navigate("/passengerdetails", { state: { selectedSeats } })}
//         >
//           Continue
//         </button>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   container: { maxWidth: "520px", margin: "30px auto", textAlign: "center" },
//   legend: {
//     display: "flex",
//     justifyContent: "space-around",
//     fontSize: "12px",
//     marginBottom: "10px",
//   },
//   summary: {
//     background: "#fff",
//     padding: "16px",
//     borderRadius: "14px",
//     marginTop: "20px",
//   },
//   row: { display: "flex", justifyContent: "space-between" },
//   total: { fontSize: "18px", fontWeight: "800", marginTop: "10px" },
//   btn: {
//     marginTop: "20px",
//     padding: "14px 30px",
//     background: "#1a73e8",
//     color: "#fff",
//     border: "none",
//     borderRadius: "14px",
//     fontWeight: "700",
//     cursor: "pointer",
//   },
// };

// export default SeatSelectionSVG;



















// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "./Navbar";
// import BackButton from "./BackButton";

// const SeatSelectionSVG = () => {
//   const navigate = useNavigate();
//   const [selectedSeats, setSelectedSeats] = useState([]);

//   const rows = Array.from({ length: 22 }, (_, i) => i + 1);
//   const seats = ["A", "B", "C", "D", "E", "F"];
//   const bookedSeats = ["1A", "2C", "4D", "7F", "10B"];

//   const seatMeta = (row, seat) => {
//     const isBusiness = row <= 4;
//     let price = isBusiness ? 4200 : 1200;
//     if (seat === "A" || seat === "F") price += 300;
//     return { cabin: isBusiness ? "Business" : "Economy", price };
//   };

//   const toggleSeat = (seatId) => {
//     if (bookedSeats.includes(seatId)) return;
//     setSelectedSeats((prev) =>
//       prev.includes(seatId)
//         ? prev.filter((s) => s !== seatId)
//         : [...prev, seatId]
//     );
//   };

//   const total = selectedSeats.reduce(
//     (sum, s) => sum + seatMeta(parseInt(s), s.slice(-1)).price,
//     0
//   );

//   return (
//     <div style={{ background: "#eef2f7", minHeight: "100vh" }}>
//       <Navbar />
//       <BackButton />
//       <div style={styles.layout}>
//         {/* LEFT – PLANE */}
//         <div style={styles.planeCard}>
//           <h2 style={styles.heading}>Choose Your Seats</h2>

//           {/* LEGEND */}
//           <div style={styles.legend}>
//             <span><i style={{ background: "#e3f2fd" }} /> Economy</span>
//             <span><i style={{ background: "#ffe0b2" }} /> Business</span>
//             <span><i style={{ background: "#1a73e8" }} /> Selected ✔</span>
//             <span><i style={{ background: "#9e9e9e" }} /> Booked ✖</span>
//           </div>

//           <div style={styles.svgWrap}>
//             <svg viewBox="0 0 700 1400" width="100%" height="1200">
//               {/* Fuselage */}
//               <path
//                 d="M350 20 C500 140,500 1260,350 1380 C200 1260,200 140,350 20 Z"
//                 fill="#ffffff"
//                 stroke="#d0d7e2"
//                 strokeWidth="5"
//               />

//               {/* Aisle */}
//               <rect x="335" y="120" width="30" height="1180" fill="#f0f0f0" />

//               {rows.map((row) =>
//                 seats.map((seat) => {
//                   const seatId = `${row}${seat}`;

//                   // 🔹 MORE SPACE BETWEEN ROWS
//                   const y = 160 + (row - 1) * 56;

//                   // 🔹 MORE SPACE FROM BOTH SIDES
//                   const xMap = {
//                     A: 120,
//                     B: 195,
//                     C: 270,
//                     D: 380,
//                     E: 455,
//                     F: 530,
//                   };

//                   const booked = bookedSeats.includes(seatId);
//                   const selected = selectedSeats.includes(seatId);
//                   const { cabin } = seatMeta(row, seat);

//                   let fill =
//                     cabin === "Business" ? "#ffe0b2" : "#e3f2fd";
//                   if (selected) fill = "#1a73e8";
//                   if (booked) fill = "#9e9e9e";

//                   return (
//                     <g
//                       key={seatId}
//                       onClick={() => toggleSeat(seatId)}
//                       style={{ cursor: booked ? "not-allowed" : "pointer" }}
//                     >
//                       <rect
//                         x={xMap[seat]}
//                         y={y}
//                         width="50"
//                         height="50"
//                         rx="14"
//                         fill={fill}
//                         stroke="#444"
//                       />

//                       {/* SYMBOL / LABEL */}
//                       <text
//                         x={xMap[seat] + 25}
//                         y={y + 32}
//                         textAnchor="middle"
//                         fontSize="14"
//                         fontWeight="700"
//                         fill={selected || booked ? "#fff" : "#000"}
//                       >
//                         {booked ? "✖" : selected ? "✔" : seat}
//                       </text>
//                     </g>
//                   );
//                 })
//               )}
//             </svg>
//           </div>
//         </div>

//         {/* RIGHT – SUMMARY */}
//         <div style={styles.summary}>
//           <h3>Seat Summary</h3>

//           {selectedSeats.length === 0 && (
//             <p style={{ color: "#777" }}>Select seats to continue</p>
//           )}

//           {selectedSeats.map((s) => {
//             const meta = seatMeta(parseInt(s), s.slice(-1));
//             return (
//               <div key={s} style={styles.summaryRow}>
//                 <div>
//                   <b>{s}</b>
//                   <div style={styles.sub}>{meta.cabin}</div>
//                 </div>
//                 <b>₹{meta.price}</b>
//               </div>
//             );
//           })}

//           <div style={styles.total}>Total ₹{total}</div>

//           <button
//   style={{
//     ...styles.btn,
//     opacity: selectedSeats.length ? 1 : 0.4,
//     cursor: selectedSeats.length ? "pointer" : "not-allowed",
//   }}
//   onClick={() => {
//     if (!selectedSeats.length) return;

//     navigate("/passengerdetails", {
//       state: {
//         seats: selectedSeats,
//         totalFare: total,
//         fromSeatSelection: true,
//       },
//     });
//   }}
// >
//   Continue
// </button>

//         </div>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   layout: {
//     maxWidth: "1400px",
//     margin: "20px auto",
//     display: "grid",
//     gridTemplateColumns: "3fr 1.2fr",
//     gap: "24px",
//   },
//   planeCard: {
//     background: "#fff",
//     borderRadius: "28px",
//     padding: "24px",
//     boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
//   },
//   heading: { marginBottom: "10px" },
//   legend: {
//     display: "flex",
//     gap: "16px",
//     fontSize: "13px",
//     marginBottom: "16px",
//   },
//   svgWrap: {
//     overflowX: "auto",
//     paddingBottom: "20px",
//   },
//   summary: {
//     background: "#fff",
//     borderRadius: "28px",
//     padding: "24px",
//     position: "sticky",
//     top: "90px",
//     height: "fit-content",
//     boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
//   },
//   summaryRow: {
//     display: "flex",
//     justifyContent: "space-between",
//     marginBottom: "14px",
//   },
//   sub: { fontSize: "12px", color: "#777" },
//   total: {
//     fontSize: "20px",
//     fontWeight: "800",
//     margin: "20px 0",
//   },
//   btn: {
//     width: "100%",
//     padding: "16px",
//     background: "#1a73e8",
//     color: "#fff",
//     border: "none",
//     borderRadius: "16px",
//     fontWeight: "700",
//     cursor: "pointer",
//   },
// };

// export default SeatSelectionSVG;


















import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import BackButton from "./BackButton";

const SeatSelectionSVG = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const flight = location.state?.flight;

  const [selectedSeats, setSelectedSeats] = useState([]);

  const rows = Array.from({ length: 22 }, (_, i) => i + 1);
  const seats = ["A", "B", "C", "D", "E", "F"];
  const bookedSeats = ["1A", "2C", "4D", "7F", "10B"];

  const seatMeta = (row, seat) => {
    const isBusiness = row <= 4;
    let price = isBusiness ? 4200 : 1200;
    if (seat === "A" || seat === "F") price += 300;
    return { cabin: isBusiness ? "Business" : "Economy", price };
  };

  const toggleSeat = (seatId) => {
    if (bookedSeats.includes(seatId)) return;
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId]
    );
  };

  const total = selectedSeats.reduce(
    (sum, s) => sum + seatMeta(parseInt(s), s.slice(-1)).price,
    0
  );
// ⭐ MOVE TO PASSENGER PAGE (NO BACKEND CALL HERE)


const handleContinue = () => {
  if (!selectedSeats.length) return;

 
navigate("/passengerdetails", {
  state: {
    seats: selectedSeats,
    totalFare: total,
    flight: flight,
    fromSeatSelection: true   // ⭐ REQUIRED
  },
});

};


  return (
    <div style={{ background: "#eef2f7", minHeight: "100vh" }}>
      <Navbar />
      <BackButton />

      <div style={styles.layout}>
        {/* LEFT */}
        <div style={styles.planeCard}>
          <h2 style={styles.heading}>Choose Your Seats</h2>

          <div style={styles.legend}>
            <span><i style={{ background: "#e3f2fd" }} /> Economy</span>
            <span><i style={{ background: "#ffe0b2" }} /> Business</span>
            <span><i style={{ background: "#1a73e8" }} /> Selected ✔</span>
            <span><i style={{ background: "#9e9e9e" }} /> Booked ✖</span>
          </div>

          <div style={styles.svgWrap}>
            <svg viewBox="0 0 700 1400" width="100%" height="1200">
              <path
                d="M350 20 C500 140,500 1260,350 1380 C200 1260,200 140,350 20 Z"
                fill="#fff"
                stroke="#d0d7e2"
                strokeWidth="5"
              />
              <rect x="335" y="120" width="30" height="1180" fill="#f0f0f0" />

              {rows.map((row) =>
                seats.map((seat) => {
                  const seatId = `${row}${seat}`;
                  const y = 160 + (row - 1) * 56;

                  const xMap = {
                    A: 120, B: 195, C: 270,
                    D: 380, E: 455, F: 530,
                  };

                  const booked = bookedSeats.includes(seatId);
                  const selected = selectedSeats.includes(seatId);
                  const { cabin } = seatMeta(row, seat);

                  let fill = cabin === "Business" ? "#ffe0b2" : "#e3f2fd";
                  if (selected) fill = "#1a73e8";
                  if (booked) fill = "#9e9e9e";

                  return (
                    <g
                      key={seatId}
                      onClick={() => toggleSeat(seatId)}
                      style={{ cursor: booked ? "not-allowed" : "pointer" }}
                    >
                      <rect x={xMap[seat]} y={y} width="50" height="50" rx="14" fill={fill} stroke="#444" />
                      <text
                        x={xMap[seat] + 25}
                        y={y + 32}
                        textAnchor="middle"
                        fontSize="14"
                        fontWeight="700"
                        fill={selected || booked ? "#fff" : "#000"}
                      >
                        {booked ? "✖" : selected ? "✔" : seat}
                      </text>
                    </g>
                  );
                })
              )}
            </svg>
          </div>
        </div>

        {/* RIGHT */}
        <div style={styles.summary}>
          <h3>Seat Summary</h3>

          {selectedSeats.length === 0 && (
            <p style={{ color: "#777" }}>Select seats to continue</p>
          )}

          {selectedSeats.map((s) => {
            const meta = seatMeta(parseInt(s), s.slice(-1));
            return (
              <div key={s} style={styles.summaryRow}>
                <div>
                  <b>{s}</b>
                  <div style={styles.sub}>{meta.cabin}</div>
                </div>
                <b>₹{meta.price}</b>
              </div>
            );
          })}

          <div style={styles.total}>Total ₹{total}</div>

          <button
            style={{
              ...styles.btn,
              opacity: selectedSeats.length ? 1 : 0.4,
              cursor: selectedSeats.length ? "pointer" : "not-allowed",
            }}
            onClick={handleContinue}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

/* ⭐ YOUR STYLES BACK */
const styles = {
  layout: {
    maxWidth: "1400px",
    margin: "20px auto",
    display: "grid",
    gridTemplateColumns: "3fr 1.2fr",
    gap: "24px",
  },
  planeCard: {
    background: "#fff",
    borderRadius: "28px",
    padding: "24px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  heading: { marginBottom: "10px" },
  legend: {
    display: "flex",
    gap: "16px",
    fontSize: "13px",
    marginBottom: "16px",
  },
  svgWrap: {
    overflowX: "auto",
    paddingBottom: "20px",
  },
  summary: {
    background: "#fff",
    borderRadius: "28px",
    padding: "24px",
    position: "sticky",
    top: "90px",
    height: "fit-content",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "14px",
  },
  sub: { fontSize: "12px", color: "#777" },
  total: {
    fontSize: "20px",
    fontWeight: "800",
    margin: "20px 0",
  },
  btn: {
    width: "100%",
    padding: "16px",
    background: "#1a73e8",
    color: "#fff",
    border: "none",
    borderRadius: "16px",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default SeatSelectionSVG;
