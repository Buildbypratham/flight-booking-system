// import React, { useState } from "react";

// const PaymentPage = () => {
//   const [cardNumber, setCardNumber] = useState("");
//   const [cardName, setCardName] = useState("");
//   const [expiry, setExpiry] = useState("");
//   const [cvv, setCvv] = useState("");
//   const [amount] = useState(299.99); // Example payment amount

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Payment Successful!");
//     // Here you can integrate real payment gateway logic
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.cardContainer}>
//         <h2 style={styles.heading}>Complete Your Payment</h2>
//         <form style={styles.form} onSubmit={handleSubmit}>
//           <label style={styles.label}>Card Number</label>
//           <input
//             type="text"
//             maxLength="16"
//             placeholder="1234 5678 9012 3456"
//             value={cardNumber}
//             onChange={(e) => setCardNumber(e.target.value)}
//             style={styles.input}
//             required
//           />

//           <label style={styles.label}>Card Holder Name</label>
//           <input
//             type="text"
//             placeholder="John Doe"
//             value={cardName}
//             onChange={(e) => setCardName(e.target.value)}
//             style={styles.input}
//             required
//           />

//           <div style={styles.row}>
//             <div style={styles.column}>
//               <label style={styles.label}>Expiry Date</label>
//               <input
//                 type="text"
//                 placeholder="MM/YY"
//                 value={expiry}
//                 onChange={(e) => setExpiry(e.target.value)}
//                 style={styles.input}
//                 required
//               />
//             </div>
//             <div style={styles.column}>
//               <label style={styles.label}>CVV</label>
//               <input
//                 type="password"
//                 maxLength="3"
//                 placeholder="123"
//                 value={cvv}
//                 onChange={(e) => setCvv(e.target.value)}
//                 style={styles.input}
//                 required
//               />
//             </div>
//           </div>

//           <div style={styles.amountBox}>
//             <span>Total Amount:</span>
//             <span style={styles.amount}>${amount.toFixed(2)}</span>
//           </div>

//           <button type="submit" style={styles.payButton}>
//             Pay Now
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// // Inline styles for premium look
// const styles = {
//   container: {
//     minHeight: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "linear-gradient(135deg, #667eea, #764ba2)",
//     fontFamily: "'Poppins', sans-serif",
//     padding: "20px",
//   },
//   cardContainer: {
//     backgroundColor: "#fff",
//     borderRadius: "20px",
//     padding: "40px",
//     width: "400px",
//     boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
//   },
//   heading: {
//     textAlign: "center",
//     marginBottom: "30px",
//     color: "#333",
//   },
//   form: {
//     display: "flex",
//     flexDirection: "column",
//   },
//   label: {
//     marginBottom: "5px",
//     fontWeight: "600",
//     color: "#555",
//   },
//   input: {
//     padding: "12px 15px",
//     marginBottom: "20px",
//     borderRadius: "10px",
//     border: "1px solid #ddd",
//     outline: "none",
//     fontSize: "16px",
//     transition: "all 0.3s",
//   },
//   row: {
//     display: "flex",
//     gap: "15px",
//   },
//   column: {
//     flex: 1,
//     display: "flex",
//     flexDirection: "column",
//   },
//   amountBox: {
//     display: "flex",
//     justifyContent: "space-between",
//     padding: "15px 20px",
//     backgroundColor: "#f5f5f5",
//     borderRadius: "12px",
//     fontWeight: "600",
//     marginBottom: "25px",
//     color: "#333",
//   },
//   amount: {
//     color: "#764ba2",
//     fontWeight: "700",
//   },
//   payButton: {
//     padding: "15px",
//     borderRadius: "12px",
//     border: "none",
//     background: "linear-gradient(135deg, #667eea, #764ba2)",
//     color: "#fff",
//     fontWeight: "700",
//     fontSize: "16px",
//     cursor: "pointer",
//     transition: "all 0.3s",
//   },
// };

// export default PaymentPage;







// import React, { useState } from "react";
// import { useLocation } from "react-router-dom";
// import BackButton from "./BackButton";

// const PaymentPage = () => {
//   const { state } = useLocation();
//   const passengers = state?.passengers || [];
//   const totalFare = state?.totalFare || 0;

//   const [cardNumber, setCardNumber] = useState("");
//   const [cardName, setCardName] = useState("");
//   const [expiry, setExpiry] = useState("");
//   const [cvv, setCvv] = useState("");
//   const [flip, setFlip] = useState(false);

//   const [processing, setProcessing] = useState(false);
//   const [showQR, setShowQR] = useState(false);

//   const formatCard = (v) =>
//     v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

//   const handlePay = () => {
//     setProcessing(true);
//     setTimeout(() => {
//       setProcessing(false);
//       setShowQR(true);
//     }, 4000);
//   };

//   return (
//     <>
//       <div className="page">
//         <BackButton />
//         <h1 className="title">Secure Airline Checkout</h1>

//         {/* ✈️ Passenger Strip */}
//         <div className="passenger-strip">
//           {passengers.map((p, i) => (
//             <span key={i}>
//               {p.firstName} {p.lastName} • Seat {p.seatId}
//             </span>
//           ))}
//         </div>

//         {/* 💳 PAYMENT */}
//         <div className="payment-grid">
//           {/* CARD */}
//           <div className={`card-wrap ${flip ? "flip" : ""}`}>
//             <div className="card front">
//               <div className="chip" />
//               <p className="card-number">
//                 {cardNumber || "#### #### #### ####"}
//               </p>
//               <div className="card-footer">
//                 <span>{cardName || "CARD HOLDER"}</span>
//                 <span>{expiry || "MM/YY"}</span>
//               </div>
//             </div>

//             <div className="card back">
//               <div className="mag-strip" />
//               <div className="cvv-box">{cvv || "***"}</div>
//             </div>
//           </div>

//           {/* FORM */}
//           <div className="form">
//             <input
//               placeholder="Card Number"
//               value={cardNumber}
//               onChange={(e) => setCardNumber(formatCard(e.target.value))}
//             />
//             <input
//               placeholder="Card Holder Name"
//               value={cardName}
//               onChange={(e) => setCardName(e.target.value.toUpperCase())}
//             />

//             <div className="row">
//               <input
//                 placeholder="MM/YY"
//                 value={expiry}
//                 onChange={(e) => setExpiry(e.target.value)}
//               />
//               <input
//                 placeholder="CVV"
//                 value={cvv}
//                 onFocus={() => setFlip(true)}
//                 onBlur={() => setFlip(false)}
//                 onChange={(e) => setCvv(e.target.value.slice(0, 3))}
//               />
//             </div>

//             <button onClick={handlePay}>
//               Pay ₹{totalFare}
//             </button>

//             {processing && (
//               <div className="loader">
//                 <div className="spinner" />
//                 Processing payment securely…
//               </div>
//             )}
//           </div>
//         </div>

//         {/* 📱 QR + BOARDING */}
//         {showQR && (
//           <div className="boarding">
//             <h2>Boarding Pass</h2>

//             <div className="qr-box">
//               <div className="qr">
//                 {Array.from({ length: 144 }).map((_, i) => (
//                   <span key={i} />
//                 ))}
//               </div>
//             </div>

//             <div className="gate-info">
//               <div>
//                 <small>GATE</small>
//                 <strong>A12</strong>
//               </div>
//               <div>
//                 <small>TERMINAL</small>
//                 <strong>3</strong>
//               </div>
//             </div>

//             <ul className="passenger-list">
//               {passengers.map((p, i) => (
//                 <li key={i}>
//                   {p.firstName} {p.lastName} — Seat {p.seatId}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>

//       {/* 🔥 INLINE CSS */}
//       <style>{`
//         body { margin:0; }

//         .page {
//           min-height:100vh;
//           padding:40px;
//           font-family:'Poppins',sans-serif;
//           background:radial-gradient(circle at top,#1e3a8a,#020617);
//           color:#fff;
//         }

//         .title {
//           text-align:center;
//           font-size:36px;
//           font-weight:900;
//           margin-bottom:20px;
//         }

//         .passenger-strip {
//           display:flex;
//           gap:16px;
//           justify-content:center;
//           flex-wrap:wrap;
//           opacity:.9;
//           margin-bottom:40px;
//         }

//         /* GRID */
//         .payment-grid {
//           max-width:1100px;
//           margin:auto;
//           display:grid;
//           grid-template-columns:1fr 1fr;
//           gap:60px;
//         }

//         /* CARD */
//         .card-wrap {
//           width:380px;
//           height:230px;
//           margin:auto;
//           position:relative;
//           perspective:1200px;
//         }

//         .card {
//           position:absolute;
//           inset:0;
//           border-radius:22px;
//           padding:24px;
//           backface-visibility:hidden;
//           background:linear-gradient(135deg,#6366f1,#22d3ee);
//           box-shadow:0 30px 80px rgba(0,0,0,.35);
//           transition:transform .8s;
//         }

//         .back {
//           transform:rotateY(180deg);
//         }

//         .flip .front {
//           transform:rotateY(180deg);
//         }

//         .flip .back {
//           transform:rotateY(360deg);
//         }

//         .chip {
//           width:52px;
//           height:40px;
//           background:linear-gradient(135deg,#fde68a,#f59e0b);
//           border-radius:8px;
//           margin-bottom:24px;
//         }

//         .card-number {
//           font-size:22px;
//           letter-spacing:3px;
//           margin-bottom:24px;
//         }

//         .card-footer {
//           display:flex;
//           justify-content:space-between;
//           font-size:14px;
//           font-weight:600;
//         }

//         .mag-strip {
//           height:42px;
//           background:#000;
//           margin-top:20px;
//         }

//         .cvv-box {
//           background:#fff;
//           color:#000;
//           width:70px;
//           margin-left:auto;
//           padding:6px;
//           margin-top:24px;
//           text-align:center;
//           border-radius:4px;
//         }

//         /* FORM */
//         .form input {
//           width:100%;
//           padding:16px;
//           margin-bottom:16px;
//           border-radius:14px;
//           border:none;
//           font-size:15px;
//         }

//         .row {
//           display:grid;
//           grid-template-columns:1fr 1fr;
//           gap:14px;
//         }

//         .form button {
//           width:100%;
//           padding:18px;
//           border:none;
//           border-radius:18px;
//           background:linear-gradient(135deg,#22c55e,#16a34a);
//           font-size:18px;
//           font-weight:800;
//           color:#fff;
//           cursor:pointer;
//         }

//         .loader {
//           margin-top:14px;
//           text-align:center;
//           font-size:14px;
//           opacity:.9;
//         }

//         .spinner {
//           width:32px;
//           height:32px;
//           border:4px solid rgba(255,255,255,.3);
//           border-top:4px solid #fff;
//           border-radius:50%;
//           margin:10px auto;
//           animation:spin 1s linear infinite;
//         }

//         @keyframes spin {
//           to { transform:rotate(360deg); }
//         }

//         /* BOARDING */
//         .boarding {
//           margin-top:80px;
//           text-align:center;
//           animation:fadeUp 1s ease;
//         }

//         @keyframes fadeUp {
//           from { opacity:0; transform:translateY(40px); }
//           to { opacity:1; transform:translateY(0); }
//         }

//         .qr-box {
//           background:#fff;
//           padding:20px;
//           border-radius:24px;
//           display:inline-block;
//           margin:30px 0;
//         }

//         .qr {
//           width:220px;
//           height:220px;
//           display:grid;
//           grid-template-columns:repeat(12,1fr);
//           gap:2px;
//         }

//         .qr span {
//           background:#000;
//         }

//         .gate-info {
//           display:flex;
//           justify-content:center;
//           gap:60px;
//           margin-bottom:20px;
//         }

//         .gate-info small {
//           display:block;
//           font-size:12px;
//           opacity:.7;
//         }

//         .gate-info strong {
//           font-size:22px;
//         }

//         .passenger-list {
//           max-width:420px;
//           margin:auto;
//           text-align:left;
//           opacity:.95;
//         }

//         @media(max-width:900px) {
//           .payment-grid {
//             grid-template-columns:1fr;
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default PaymentPage;






















// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import BackButton from "./BackButton";

// const PaymentPage = () => {
//   const { state } = useLocation();
//   const navigate = useNavigate();

//   const passengers = state?.passengers || [];
//   const seats = state?.seats || {};
//   const totalFare = state?.totalFare || 0;
//   const flight = state?.flight || null;

//   const [cardNumber, setCardNumber] = useState("");
//   const [cardName, setCardName] = useState("");
//   const [expiry, setExpiry] = useState("");
//   const [cvv, setCvv] = useState("");
//   const [flip, setFlip] = useState(false);

//   const [processing, setProcessing] = useState(false);
//   const [showQR, setShowQR] = useState(false);
//   const [bookingId, setBookingId] = useState(null);

//   const formatCard = (v) =>
//     v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

//  const handlePay = async () => {

//   setProcessing(true);

//   try {
//     const res = await fetch("http://localhost:8080/api/payment/process", {
 
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//      body: JSON.stringify({

//   flightId: flight?.id || 1,
//   totalFare: totalFare,

//   passengers: passengers.map(p => ({
//     firstName: p.firstName,
//     lastName: p.lastName,
//     gender: p.gender,
//     seatId: p.seatId,
//     email: p.email,
//     phone: p.phone
//   })),

//   payment: {
//     cardNumber,
//     cardName,
//     expiry,
//     method: "CARD"
//   }
// }),
//     });
    

//     if (!res.ok) throw new Error("Server error");

// const data = await res.json();


//     console.log("Booking confirmed:", data);

//     setBookingId(data.bookingId);
//     setShowQR(true);
//   } catch (err) {
//     console.error("Payment failed:", err);
//     alert("Payment failed ❌");
//   }

//   setProcessing(false);
// };



//   return (
//     <>
//       <div className="page">
//         <BackButton />
//         <h1 className="title">Secure Airline Checkout</h1>

//         <div className="passenger-strip">
//           {passengers.map((p, i) => (
//             <span key={i}>
//               {p.firstName} {p.lastName} • Seat {p.seatId}
//             </span>
//           ))}
//         </div>

//         <div className="payment-grid">
//           <div className={`card-wrap ${flip ? "flip" : ""}`}>
//             <div className="card front">
//               <div className="chip" />
//               <p className="card-number">
//                 {cardNumber || "#### #### #### ####"}
//               </p>
//               <div className="card-footer">
//                 <span>{cardName || "CARD HOLDER"}</span>
//                 <span>{expiry || "MM/YY"}</span>
//               </div>
//             </div>

//             <div className="card back">
//               <div className="mag-strip" />
//               <div className="cvv-box">{cvv || "***"}</div>
//             </div>
//           </div>

//           <div className="form">
//             <input
//               placeholder="Card Number"
//               value={cardNumber}
//               onChange={(e) => setCardNumber(formatCard(e.target.value))}
//             />
//             <input
//               placeholder="Card Holder Name"
//               value={cardName}
//               onChange={(e) => setCardName(e.target.value.toUpperCase())}
//             />

//             <div className="row">
//               <input
//                 placeholder="MM/YY"
//                 value={expiry}
//                 onChange={(e) => setExpiry(e.target.value)}
//               />
//               <input
//                 placeholder="CVV"
//                 value={cvv}
//                 onFocus={() => setFlip(true)}
//                 onBlur={() => setFlip(false)}
//                 onChange={(e) => setCvv(e.target.value.slice(0, 3))}
//               />
//             </div>

//             <button onClick={handlePay}>
//               Pay ₹{totalFare}
//             </button>

//             {processing && (
//               <div className="loader">
//                 <div className="spinner" />
//                 Processing payment securely…
//               </div>
//             )}
//           </div>
//         </div>

//         {showQR && (
//           <div className="boarding">
//             <h2>Booking Confirmed 🎉</h2>
//             <p>Booking ID: {bookingId}</p>

//             <div className="qr-box">
//               <div className="qr">
//                 {Array.from({ length: 144 }).map((_, i) => (
//                   <span key={i} />
//                 ))}
//               </div>
//             </div>

//             <ul className="passenger-list">
//               {passengers.map((p, i) => (
//                 <li key={i}>
//                   {p.firstName} {p.lastName} — Seat {p.seatId}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>

//        <style>{`
//         body { margin:0; }

//         .page {
//           min-height:100vh;
//           padding:40px;
//           font-family:'Poppins',sans-serif;
//           background:radial-gradient(circle at top,#1e3a8a,#020617);
//           color:#fff;
//         }

//         .title {
//           text-align:center;
//           font-size:36px;
//           font-weight:900;
//           margin-bottom:20px;
//         }

//         .passenger-strip {
//           display:flex;
//           gap:16px;
//           justify-content:center;
//           flex-wrap:wrap;
//           opacity:.9;
//           margin-bottom:40px;
//         }

//         /* GRID */
//         .payment-grid {
//           max-width:1100px;
//           margin:auto;
//           display:grid;
//           grid-template-columns:1fr 1fr;
//           gap:60px;
//         }

//         /* CARD */
//         .card-wrap {
//           width:380px;
//           height:230px;
//           margin:auto;
//           position:relative;
//           perspective:1200px;
//         }

//         .card {
//           position:absolute;
//           inset:0;
//           border-radius:22px;
//           padding:24px;
//           backface-visibility:hidden;
//           background:linear-gradient(135deg,#6366f1,#22d3ee);
//           box-shadow:0 30px 80px rgba(0,0,0,.35);
//           transition:transform .8s;
//         }

//         .back {
//           transform:rotateY(180deg);
//         }

//         .flip .front {
//           transform:rotateY(180deg);
//         }

//         .flip .back {
//           transform:rotateY(360deg);
//         }

//         .chip {
//           width:52px;
//           height:40px;
//           background:linear-gradient(135deg,#fde68a,#f59e0b);
//           border-radius:8px;
//           margin-bottom:24px;
//         }

//         .card-number {
//           font-size:22px;
//           letter-spacing:3px;
//           margin-bottom:24px;
//         }

//         .card-footer {
//           display:flex;
//           justify-content:space-between;
//           font-size:14px;
//           font-weight:600;
//         }

//         .mag-strip {
//           height:42px;
//           background:#000;
//           margin-top:20px;
//         }

//         .cvv-box {
//           background:#fff;
//           color:#000;
//           width:70px;
//           margin-left:auto;
//           padding:6px;
//           margin-top:24px;
//           text-align:center;
//           border-radius:4px;
//         }

//         /* FORM */
//         .form input {
//           width:100%;
//           padding:16px;
//           margin-bottom:16px;
//           border-radius:14px;
//           border:none;
//           font-size:15px;
//         }

//         .row {
//           display:grid;
//           grid-template-columns:1fr 1fr;
//           gap:14px;
//         }

//         .form button {
//           width:100%;
//           padding:18px;
//           border:none;
//           border-radius:18px;
//           background:linear-gradient(135deg,#22c55e,#16a34a);
//           font-size:18px;
//           font-weight:800;
//           color:#fff;
//           cursor:pointer;
//         }

//         .loader {
//           margin-top:14px;
//           text-align:center;
//           font-size:14px;
//           opacity:.9;
//         }

//         .spinner {
//           width:32px;
//           height:32px;
//           border:4px solid rgba(255,255,255,.3);
//           border-top:4px solid #fff;
//           border-radius:50%;
//           margin:10px auto;
//           animation:spin 1s linear infinite;
//         }

//         @keyframes spin {
//           to { transform:rotate(360deg); }
//         }

//         /* BOARDING */
//         .boarding {
//           margin-top:80px;
//           text-align:center;
//           animation:fadeUp 1s ease;
//         }

//         @keyframes fadeUp {
//           from { opacity:0; transform:translateY(40px); }
//           to { opacity:1; transform:translateY(0); }
//         }

//         .qr-box {
//           background:#fff;
//           padding:20px;
//           border-radius:24px;
//           display:inline-block;
//           margin:30px 0;
//         }

//         .qr {
//           width:220px;
//           height:220px;
//           display:grid;
//           grid-template-columns:repeat(12,1fr);
//           gap:2px;
//         }

//         .qr span {
//           background:#000;
//         }

//         .gate-info {
//           display:flex;
//           justify-content:center;
//           gap:60px;
//           margin-bottom:20px;
//         }

//         .gate-info small {
//           display:block;
//           font-size:12px;
//           opacity:.7;
//         }

//         .gate-info strong {
//           font-size:22px;
//         }

//         .passenger-list {
//           max-width:420px;
//           margin:auto;
//           text-align:left;
//           opacity:.95;
//         }

//         @media(max-width:900px) {
//           .payment-grid {
//             grid-template-columns:1fr;
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default PaymentPage;











// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// import BackButton from "./BackButton";

// const PaymentPage = () => {
//   const { state } = useLocation();
//   const navigate = useNavigate();


//   const passengers = state?.passengers || [];
//   const totalFare = state?.totalFare || 0;
//   const flight = state?.flight || null;

//   const [cardNumber, setCardNumber] = useState("");
//   const [cardName, setCardName] = useState("");
//   const [expiry, setExpiry] = useState("");
//   const [cvv, setCvv] = useState("");
//   const [flip, setFlip] = useState(false);
//   const [processing, setProcessing] = useState(false);
//   const [showQR, setShowQR] = useState(false);
//   const [bookingId, setBookingId] = useState(null);

//   const formatCard = (v) =>
//     v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

//   const handlePay = async () => {
//     setProcessing(true);
//     try {
      
//       const res = await fetch("http://localhost:8080/api/payment/process", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
        
//        body: JSON.stringify({
//   flightId: flight?.id || 1,
//   totalFare,
//   passengers,
//   seats: passengers.length,
//   cardNumber,
//   cardName,
//   expiry,
//   cvv
// })
//       });

//       if (!res.ok) throw new Error("Server error");
//       const data = await res.json();
//       // setBookingId(data.bookingId);
//       // setShowQR(true);

//       setBookingId(data.bookingId);
// setShowQR(true);

// // 👇 ADD THIS NAVIGATION
// navigate("/boardingpass", {
//   state: {
//     passengers,
//     totalFare,
//     flight,
//     bookingId: data.bookingId
//   }
// });

//     } catch {
//       alert("Payment failed ❌");
//     }
//     setProcessing(false);
//   };

//   return (
//     <>
//       <div className="page">

//         {/* BACK BUTTON WRAPPER */}
//         <div className="back-wrap">
//           <BackButton />
//         </div>

//         <h1 className="title">Secure Airline Payment</h1>

//         {/* SUMMARY PANEL */}
//        <div className="summary">
//   <div>
//     <span>Passengers</span>
//     <strong>{passengers.length}</strong>
//   </div>

//   <div>
//     <span>Seats</span>
//     <strong>
//       {passengers.map(p => p.seatId).join(", ")}
//     </strong>
//   </div>

//   <div>
//     <span>Seat Fare</span>
//     <strong>₹{Math.round(totalFare / (passengers.length || 1))}</strong>
//   </div>

//   <div>
//     <span>Total</span>
//     <strong>₹{totalFare}</strong>
//   </div>
// </div>


//         <div className="grid">

//           {/* CARD */}
//           <div className={`card-wrap ${flip ? "flip" : ""}`}>
//             <div className="card front">
//               <div className="chip"/>
//               <p className="number">
//                 {cardNumber || "#### #### #### ####"}
//               </p>
//               <div className="footer">
//                 <span>{cardName || "CARD HOLDER"}</span>
//                 <span>{expiry || "MM/YY"}</span>
//               </div>
//             </div>

//             <div className="card back">
//               <div className="mag"/>
//               <div className="cvv">{cvv || "***"}</div>
//             </div>
//           </div>

//           {/* FORM */}
//           <div className="panel">
//             <input
//               placeholder="Card Number"
//               value={cardNumber}
//               onChange={(e)=>setCardNumber(formatCard(e.target.value))}
//             />
//             <input
//               placeholder="Card Holder Name"
//               value={cardName}
//               onChange={(e)=>setCardName(e.target.value.toUpperCase())}
//             />

//             <div className="row">
//               <input
//                 placeholder="MM/YY"
//                 value={expiry}
//                 onChange={(e)=>setExpiry(e.target.value)}
//               />
//               <input
//                 placeholder="CVV"
//                 value={cvv}
//                 onFocus={()=>setFlip(true)}
//                 onBlur={()=>setFlip(false)}
//                 onChange={(e)=>setCvv(e.target.value.slice(0,3))}
//               />
//             </div>

//             <button className="pay" onClick={handlePay}>
//               Pay ₹{totalFare}
//             </button>

//             {processing && <div className="loader">Processing secure payment...</div>}
//           </div>
//         </div>

//         {/* SUCCESS */}
//         {showQR && (
//           <div className="success">
//             <h2>Booking Confirmed ✈️</h2>
//             <p>Booking ID: {bookingId}</p>

//             <div className="actions">
//               <button className="download">Download Boarding Pass</button>
//               <button className="download alt">Download Ticket PDF</button>
//             </div>

//             <ul>
//               {passengers.map((p,i)=>(
//                 <li key={i}>{p.firstName} {p.lastName} — Seat {p.seatId}</li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>

//       <style>{`


//       .page {
//   min-height: 100vh;
//   padding: 40px;
//   font-family: Poppins, sans-serif;

//   /* premium airline luxury background */
//   background: radial-gradient(circle at top, #ffffff 0%, #dbe9f7 40%, #a9c4e0 100%);
  
//   color: #1c1c1c;
// }



// /* Title */
// .title{
//   text-align:center;
//   font-size:34px;
//   font-weight:800;
//   margin-bottom:30px;
//   color:#222;
// }

// /* Summary panel */
// .summary{
//   max-width:700px;
//   margin:0 auto 40px;
//   display:flex;
//   justify-content:space-between;
//   padding:22px 30px;
//   border-radius:14px;
//   background:white;
//   box-shadow:0 8px 24px rgba(0,0,0,.06);
// }

// .summary span{opacity:.6;font-size:13px}
// .summary strong{display:block;font-size:20px;margin-top:4px}

// /* Grid */
// .grid{
//   display:grid;
//   grid-template-columns:1fr 1fr;
//   gap:60px;
//   max-width:1100px;
//   margin:auto;
// }

// /* Payment panel */
// .panel{
//   background:white;
//   padding:30px;
//   border-radius:16px;
//   box-shadow:0 10px 30px rgba(0,0,0,.07);
// }

// input{
//   width:100%;
//   padding:15px;
//   border-radius:10px;
//   border:1px solid #e3e6ea;
//   margin-bottom:16px;
//   font-size:14px;
// }

// .row{display:grid;grid-template-columns:1fr 1fr;gap:14px}

// /* Pay button — premium airline gold */
// .pay{
//   width:100%;
//   padding:16px;
//   border:none;
//   border-radius:12px;
//   background:#b38b2e;
//   color:white;
//   font-weight:700;
//   cursor:pointer;
//   font-size:16px;
//   transition:.2s;
// }

// .pay:hover{
//   background:#9a7424;
//   transform:translateY(-1px);
// }

// .loader{
//   margin-top:14px;
//   text-align:center;
//   font-size:14px;
//   color:#555;
// }

// /* CARD DESIGN */
// .card-wrap{
//   width:380px;
//   height:230px;
//   margin:auto;
//   perspective:1200px;
// }

// .card{
//   position:absolute;
//   inset:0;
//   border-radius:18px;
//   padding:24px;
//   backface-visibility:hidden;
//   background:linear-gradient(135deg,#2c2f36,#111317);
//   color:white;
//   box-shadow:0 25px 60px rgba(0,0,0,.35);
//   transition:transform .7s;
// }

// .back{transform:rotateY(180deg)}
// .flip .front{transform:rotateY(180deg)}
// .flip .back{transform:rotateY(360deg)}

// .number{font-size:22px;letter-spacing:3px;margin:20px 0}
// .footer{display:flex;justify-content:space-between;font-size:14px}

// .mag{height:40px;background:black;margin-top:20px}
// .cvv{background:white;color:black;width:70px;margin-left:auto;padding:6px;margin-top:24px;text-align:center;border-radius:4px}

// /* SUCCESS SECTION */
// .success{
//   margin-top:70px;
//   text-align:center;
//   padding:34px;
//   background:white;
//   border-radius:18px;
//   max-width:700px;
//   margin-left:auto;
//   margin-right:auto;
//   box-shadow:0 15px 40px rgba(0,0,0,.08);
// }

// .actions{
//   display:flex;
//   gap:18px;
//   justify-content:center;
//   margin:20px 0;
// }

// /* Download buttons */
// .download{
//   padding:14px 24px;
//   border:none;
//   border-radius:10px;
//   background:#1c7c54;
//   color:white;
//   font-weight:600;
//   cursor:pointer;
// }

// .download.alt{
//   background:#333;
// }

// /* Mobile */
// @media(max-width:900px){
//   .grid{grid-template-columns:1fr}
// }


//       `}</style>
//     </>
//   );
// };

// export default PaymentPage;







import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import BackButton from "./BackButton";

const PaymentPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const passengers = state?.passengers || [];
  const totalFare = state?.totalFare || 0;
  const flight = state?.flight || null;

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [flip, setFlip] = useState(false);
  const [processing, setProcessing] = useState(false);

  const formatCard = (v) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  /* ✅ VALIDATION CHECK */
  const isFormValid =
    cardNumber.replace(/\s/g, "").length === 12 &&
    cardName.trim().length > 2 &&
    expiry.length === 5 &&
    cvv.length === 3;

  /* ✅ PAYMENT HANDLER */
 const handlePay = async () => {
  setProcessing(true);
  try {
    const token = localStorage.getItem("token");   // 👈 add this line

    const res = await fetch("http://localhost:8080/api/payment/process", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`   // 👈 send token to backend
      },
      body: JSON.stringify({
        flightId: flight?.id || 1,
        totalFare,
        passengers,
        seats: passengers.length,
        cardNumber,
        cardName,
        expiry,
        cvv
      })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Payment failed");
      setProcessing(false);
      return;
    }

    // ✅ success → go to boarding page
    navigate("/boarding", { state: data });

  } catch (err) {
    console.error(err);
    alert("Server error during payment");
  } finally {
    setProcessing(false);
  }
};

  return (
    <>
      <div className="page">

        <div className="back-wrap">
          <BackButton />
        </div>

        <h1 className="title">Secure Airline Payment</h1>

        {/* SUMMARY */}
        <div className="summary">
          <div>
            <span>Passengers</span>
            <strong>{passengers.length}</strong>
          </div>

          <div>
            <span>Seats</span>
            <strong>{passengers.map(p => p.seatId).join(", ")}</strong>
          </div>

          <div>
            <span>Seat Fare</span>
            <strong>₹{Math.round(totalFare / (passengers.length || 1))}</strong>
          </div>

          <div>
            <span>Total</span>
            <strong>₹{totalFare}</strong>
          </div>
        </div>

        <div className="grid">

          {/* CARD UI */}
          <div className={`card-wrap ${flip ? "flip" : ""}`}>
            <div className="card front">
              <div className="chip"/>
              <p className="number">
                {cardNumber || "#### #### #### ####"}
              </p>
              <div className="footer">
                <span>{cardName || "CARD HOLDER"}</span>
                <span>{expiry || "MM/YY"}</span>
              </div>
            </div>

            <div className="card back">
              <div className="mag"/>
              <div className="cvv">{cvv || "***"}</div>
            </div>
          </div>

          {/* FORM */}
          <div className="panel">
            <input
              placeholder="Card Number"
              value={cardNumber}
              onChange={(e)=>setCardNumber(formatCard(e.target.value))}
            />
            <input
              placeholder="Card Holder Name"
              value={cardName}
              onChange={(e)=>setCardName(e.target.value.toUpperCase())}
            />

            <div className="row">
              <input
                placeholder="MM/YY"
                value={expiry}
                onChange={(e)=>setExpiry(e.target.value)}
              />
              <input
                placeholder="CVV"
                value={cvv}
                onFocus={()=>setFlip(true)}
                onBlur={()=>setFlip(false)}
                onChange={(e)=>setCvv(e.target.value.slice(0,3))}
              />
            </div>

            {/* ✅ DISABLED UNTIL VALID */}
            <button
              className="pay"
              onClick={handlePay}
              disabled={!isFormValid || processing}
              style={{
                opacity: !isFormValid ? 0.5 : 1,
                cursor: !isFormValid ? "not-allowed" : "pointer"
              }}
            >
              {processing ? "Processing..." : `Pay ₹${totalFare}`}
            </button>

          </div>
        </div>
      </div>

     <style>{`


      .page {
  min-height: 100vh;
  padding: 40px;
  font-family: Poppins, sans-serif;

  /* premium airline luxury background */
  background: radial-gradient(circle at top, #ffffff 0%, #dbe9f7 40%, #a9c4e0 100%);
  
  color: #1c1c1c;
}



/* Title */
.title{
  text-align:center;
  font-size:34px;
  font-weight:800;
  margin-bottom:30px;
  color:#222;
}

/* Summary panel */
.summary{
  max-width:700px;
  margin:0 auto 40px;
  display:flex;
  justify-content:space-between;
  padding:22px 30px;
  border-radius:14px;
  background:white;
  box-shadow:0 8px 24px rgba(0,0,0,.06);
}

.summary span{opacity:.6;font-size:13px}
.summary strong{display:block;font-size:20px;margin-top:4px}

/* Grid */
.grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:60px;
  max-width:1100px;
  margin:auto;
}

/* Payment panel */
.panel{
  background:white;
  padding:30px;
  border-radius:16px;
  box-shadow:0 10px 30px rgba(0,0,0,.07);
}

input{
  width:100%;
  padding:15px;
  border-radius:10px;
  border:1px solid #e3e6ea;
  margin-bottom:16px;
  font-size:14px;
}

.row{display:grid;grid-template-columns:1fr 1fr;gap:14px}

/* Pay button — premium airline gold */
.pay{
  width:100%;
  padding:16px;
  border:none;
  border-radius:12px;
  background:#b38b2e;
  color:white;
  font-weight:700;
  cursor:pointer;
  font-size:16px;
  transition:.2s;
}

.pay:hover{
  background:#9a7424;
  transform:translateY(-1px);
}

.loader{
  margin-top:14px;
  text-align:center;
  font-size:14px;
  color:#555;
}

/* CARD DESIGN */
.card-wrap{
  width:380px;
  height:230px;
  margin:auto;
  perspective:1200px;
}

.card{
  position:absolute;
  inset:0;
  border-radius:18px;
  padding:24px;
  backface-visibility:hidden;
  background:linear-gradient(135deg,#2c2f36,#111317);
  color:white;
  box-shadow:0 25px 60px rgba(0,0,0,.35);
  transition:transform .7s;
}

.back{transform:rotateY(180deg)}
.flip .front{transform:rotateY(180deg)}
.flip .back{transform:rotateY(360deg)}

.number{font-size:22px;letter-spacing:3px;margin:20px 0}
.footer{display:flex;justify-content:space-between;font-size:14px}

.mag{height:40px;background:black;margin-top:20px}
.cvv{background:white;color:black;width:70px;margin-left:auto;padding:6px;margin-top:24px;text-align:center;border-radius:4px}

/* SUCCESS SECTION */
.success{
  margin-top:70px;
  text-align:center;
  padding:34px;
  background:white;
  border-radius:18px;
  max-width:700px;
  margin-left:auto;
  margin-right:auto;
  box-shadow:0 15px 40px rgba(0,0,0,.08);
}

.actions{
  display:flex;
  gap:18px;
  justify-content:center;
  margin:20px 0;
}

/* Download buttons */
.download{
  padding:14px 24px;
  border:none;
  border-radius:10px;
  background:#1c7c54;
  color:white;
  font-weight:600;
  cursor:pointer;
}

.download.alt{
  background:#333;
}

/* Mobile */
@media(max-width:900px){
  .grid{grid-template-columns:1fr}
}


      `}</style>
    </>
  );
};

export default PaymentPage;