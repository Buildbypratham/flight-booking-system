// import React, { useRef } from "react";
// // import QRCode from "qrcode.react";
// import { QRCodeCanvas } from "qrcode.react";

// import { useLocation } from "react-router-dom";
// import { useReactToPrint } from "react-to-print";
// import BackButton from "./BackButton";

// const BoardingPass = () => {
//   const { state } = useLocation();
//   const printRef = useRef();

//   const bookingId = state?.bookingId;
//   const passengers = state?.passengers || [];
//   const flight = state?.flight || {};
//   const totalFare = state?.totalFare || 0;

//   const handlePrint = useReactToPrint({
//     content: () => printRef.current,
//     documentTitle: `Ticket_${bookingId}`,
//   });

//   return (
//     <div className="page">
//       <BackButton />

//       <h1 className="title">E-Ticket & Boarding Pass</h1>

//       <div className="actions">
//         <button onClick={handlePrint}>Download / Print PDF</button>
//       </div>

//       <div className="print-area" ref={printRef}>

//         {/* MASTER TICKET HEADER */}
//         <div className="ticket-header">
//           <div>
//             <h2>SKYLINE AIRWAYS</h2>
//             <p>Electronic Ticket Receipt</p>
//           </div>

//           <div className="ticket-meta">
//             <div>
//               <span>Booking ID</span>
//               <strong>{bookingId}</strong>
//             </div>
//             <div>
//               <span>Total Paid</span>
//               <strong>₹{totalFare}</strong>
//             </div>
//           </div>
//         </div>

//         {/* FLIGHT INFO */}
//         <div className="flight-box">
//           <div>
//             <span>Flight</span>
//             <strong>{flight?.flightNumber}</strong>
//           </div>
//           <div>
//             <span>Date</span>
//             <strong>{flight?.date}</strong>
//           </div>
//           <div>
//             <span>Route</span>
//             <strong>{flight?.from} → {flight?.to}</strong>
//           </div>
//           <div>
//             <span>Departure</span>
//             <strong>{flight?.departure}</strong>
//           </div>
//         </div>

//         {/* BOARDING PASS PER PASSENGER */}
//         {passengers.map((p, index) => (
//           <div className="boarding-card" key={index}>

//             <div className="left">
//               <div className="route">
//                 <h3>{flight?.from}</h3>
//                 <span>→</span>
//                 <h3>{flight?.to}</h3>
//               </div>

//               <div className="passenger-grid">
//                 <div>
//                   <span>Passenger</span>
//                   <strong>{p.firstName} {p.lastName}</strong>
//                 </div>

//                 <div>
//                   <span>Seat</span>
//                   <strong>{p.seatId}</strong>
//                 </div>

//                 <div>
//                   <span>Gender</span>
//                   <strong>{p.gender}</strong>
//                 </div>

//                 <div>
//                   <span>Email</span>
//                   <strong>{p.email}</strong>
//                 </div>

//                 <div>
//                   <span>Phone</span>
//                   <strong>{p.phone}</strong>
//                 </div>
//               </div>
//             </div>

//             <div className="right">
//               <QRCode
//                 value={`Booking:${bookingId}|Seat:${p.seatId}|Flight:${flight?.flightNumber}`}
//                 size={120}
//               />
              
//               <p>{bookingId}</p>
//             </div>
//           </div>
//         ))}

//       </div>

//       <style>{`
//         .page{
//           min-height:100vh;
//           padding:40px;
//           font-family:Poppins,sans-serif;
//           background:linear-gradient(135deg,#f4f4f4,#eaeaea);
//         }

//         .title{
//           text-align:center;
//           font-size:34px;
//           font-weight:800;
//           margin-bottom:30px;
//         }

//         .actions{
//           text-align:center;
//           margin-bottom:30px;
//         }

//         .actions button{
//           padding:14px 28px;
//           border:none;
//           border-radius:12px;
//           background:#111;
//           color:white;
//           font-weight:600;
//           cursor:pointer;
//         }

//         .print-area{
//           max-width:900px;
//           margin:auto;
//         }

//         .ticket-header{
//           background:white;
//           padding:30px;
//           border-radius:18px;
//           box-shadow:0 10px 30px rgba(0,0,0,.08);
//           display:flex;
//           justify-content:space-between;
//           margin-bottom:30px;
//         }

//         .ticket-header h2{
//           margin:0;
//           letter-spacing:2px;
//         }

//         .ticket-meta span{
//           font-size:12px;
//           opacity:.6;
//         }

//         .flight-box{
//           background:white;
//           padding:25px;
//           border-radius:18px;
//           display:flex;
//           justify-content:space-between;
//           margin-bottom:30px;
//           box-shadow:0 10px 30px rgba(0,0,0,.08);
//         }

//         .boarding-card{
//           display:flex;
//           justify-content:space-between;
//           background:white;
//           padding:30px;
//           border-radius:20px;
//           margin-bottom:25px;
//           box-shadow:0 10px 30px rgba(0,0,0,.08);
//           border-left:8px solid #111;
//         }

//         .route{
//           display:flex;
//           align-items:center;
//           gap:20px;
//           font-size:22px;
//           font-weight:700;
//           margin-bottom:20px;
//         }

//         .passenger-grid{
//           display:grid;
//           grid-template-columns:repeat(2,1fr);
//           gap:20px;
//         }

//         .passenger-grid span{
//           font-size:12px;
//           opacity:.6;
//         }

//         .passenger-grid strong{
//           display:block;
//           font-size:15px;
//         }

//         .right{
//           text-align:center;
//           border-left:2px dashed #ccc;
//           padding-left:30px;
//         }

//         @media print {
//           button, .actions { display:none; }
//           body { background:white; }
//         }

//         @media(max-width:900px){
//           .boarding-card{
//             flex-direction:column;
//           }
//           .right{
//             border:none;
//             padding:0;
//             margin-top:20px;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default BoardingPass;
















import React, { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { useLocation } from "react-router-dom";
import BackButton from "./BackButton";

const BoardingPass = () => {
  const { state } = useLocation();
  const [show, setShow] = useState(false);

  const bookingId = state?.bookingId || "NA12345";
  const passengers = state?.passengers || [];
  const flight = state?.flight || {};
  const totalFare = state?.totalFare || 0;

  const seatPrice = Math.round(totalFare / (passengers.length || 1));

  useEffect(() => {
    setTimeout(() => setShow(true), 300); // reveal animation
  }, []);

  return (
    <div className="page">
      <BackButton />

      <h1 className="title">E-Ticket & Boarding Pass</h1>

      {passengers.map((p, i) => (
        <div className={`ticket ${show ? "show" : ""}`} key={i}>

          {/* LEFT MAIN */}
          <div className="main">

            {/* AIRLINE HEADER */}
            <div className="airline">
              <div className="logo">✈ AIR INDIA</div>
              <div className="flightno">{flight.flightNumber}</div>
            </div>

            {/* ROUTE */}
            <div className="route">
              <div>
                <h2>{flight.from}</h2>
                <span>Departure</span>
              </div>

              <div className="plane">────────✈────────</div>

              <div>
                <h2>{flight.to}</h2>
                <span>Arrival</span>
              </div>
            </div>

            {/* FLIGHT META */}
            <div className="meta">
              <div><span>Date</span><strong>{flight.date}</strong></div>
              <div><span>Time</span><strong>{flight.departure}</strong></div>
              <div><span>Terminal</span><strong>T1</strong></div>
              <div><span>Gate</span><strong>G12</strong></div>
              <div><span>Boarding Group</span><strong>B</strong></div>
            </div>

            {/* PASSENGER */}
           <div className="passenger">
  <h3>Passenger Details</h3>

  <div className="p-row">
    <span>Name</span>
    <strong>{p.firstName} {p.lastName}</strong>
  </div>

  <div className="p-row">
    <span>Gender</span>
    <strong>{p.gender}</strong>
  </div>

  <div className="p-row">
    <span>Email</span>
    <strong>{p.email}</strong>
  </div>

  <div className="p-row">
    <span>Phone</span>
    <strong>{p.phone}</strong>
  </div>

  <div className="p-row">
    <span>Seat</span>
    <strong>{p.seatId}</strong>
  </div>

  <div className="p-row">
    <span>Booking ID</span>
    <strong>{bookingId}</strong>
  </div>
</div>


            {/* FARE */}
            <div className="fare">
              <div><span>Seat Fare</span><strong>₹{seatPrice}</strong></div>
              <div><span>Total Paid</span><strong>₹{totalFare}</strong></div>
            </div>

          </div>

          {/* QR STRIP */}
          <div className="qr">
            <QRCodeCanvas
              value={`BOOK:${bookingId}|FLIGHT:${flight.flightNumber}|SEAT:${p.seatId}`}
              size={130}
            />
            <p>Scan at Boarding Gate</p>
          </div>

        </div>
      ))}

      <button className="print" onClick={() => window.print()}>
        Download / Save as PDF
      </button>

<style>{`

.page{
  min-height:100vh;
  padding:40px;
  background:linear-gradient(180deg,#eef2f7,#e6edf5);
  font-family:Poppins,sans-serif;
  display:flex;
  flex-direction:column;
  align-items:center;
}

.title{
  font-size:34px;
  font-weight:800;
  margin-bottom:30px;
}

/* TICKET CARD */
.ticket{
  width:950px;
  background:white;
  border-radius:22px;
  display:flex;
  overflow:hidden;
  margin-bottom:30px;
  box-shadow:0 30px 80px rgba(0,0,0,.1);
  transform:translateY(40px);
  opacity:0;
  transition:.6s ease;
}

.ticket.show{
  transform:translateY(0);
  opacity:1;
}

.main{
  flex:3;
  padding:35px 45px;
}

.qr{
  flex:1;
  border-left:2px dashed #ddd;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:10px;
  background:#fafafa;
}

/* AIRLINE HEADER */
.airline{
  display:flex;
  justify-content:space-between;
  margin-bottom:25px;
}

.logo{
  font-weight:800;
  font-size:18px;
  letter-spacing:1px;
}

.flightno{
  font-weight:700;
  font-size:18px;
}

/* ROUTE */
.route{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:25px;
}

.route h2{margin:0;font-size:28px}
.plane{opacity:.6}

/* META */
.meta{
  display:grid;
  grid-template-columns:repeat(5,1fr);
  gap:20px;
  margin-bottom:25px;
}

.meta span{font-size:12px;opacity:.6}

/* PASSENGER */
.passenger{
  background:#f7f9fc;
  padding:20px;
  border-radius:14px;
  margin-bottom:20px;
}
.passenger{
  background:#f7f9fc;
  padding:22px;
  border-radius:14px;
  margin-bottom:22px;
}

.passenger h3{
  margin-bottom:14px;
}

.p-row{
  display:flex;
  justify-content:space-between;
  padding:10px 0;
  border-bottom:1px dashed #e1e5ec;
  align-items:center;
}

.p-row:last-child{
  border-bottom:none;
}

.p-row span{
  font-size:13px;
  opacity:.65;
}

.p-row strong{
  font-weight:600;
  text-align:right;
  max-width:60%;
  word-break:break-word;
}


.grid span{font-size:12px;opacity:.6}

/* FARE */
.fare{
  display:flex;
  justify-content:space-between;
  padding-top:10px;
  border-top:1px dashed #ddd;
  font-size:16px;
}

/* PRINT BUTTON */
.print{
  padding:16px 40px;
  border:none;
  border-radius:14px;
  background:#111;
  color:white;
  font-weight:600;
  cursor:pointer;
}

/* PRINT MODE */
@media print{
  body *{visibility:hidden}
  .ticket, .ticket *{visibility:visible}
  .ticket{position:absolute;left:0;top:0;width:100%}
  .print{display:none}
}

/* MOBILE */
@media(max-width:950px){
  .ticket{width:100%;flex-direction:column}
  .qr{border-left:none;border-top:2px dashed #ddd}
}

`}</style>
    </div>
  );
};

export default BoardingPass;
