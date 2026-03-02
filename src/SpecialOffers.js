// // import React from "react";
// // import { useNavigate } from "react-router-dom";

// // const offers = [
// //   {
// //     id: 1,
// //     title: "Flat ₹2,000 OFF on Domestic Flights",
// //     airline: "IndiGo • Air India • Vistara",
// //     code: "FLYINDIA",
// //     discount: "₹2,000",
// //     validity: "Valid till 31 March 2025",
// //     highlight: true,
// //     details: [
// //       "Applicable on domestic one-way & round trips",
// //       "Minimum booking value ₹6,000",
// //       "Valid on website & mobile app",
// //       "Cannot be combined with other offers",
// //     ],
// //   },
// //   {
// //     id: 2,
// //     title: "Up to 20% OFF on International Flights",
// //     airline: "Emirates • Qatar • Singapore Airlines",
// //     code: "INTL20",
// //     discount: "20%",
// //     validity: "Valid till 15 April 2025",
// //     details: [
// //       "Applicable on international routes only",
// //       "Maximum discount ₹12,000",
// //       "Travel dates till June 2025",
// //       "Offer valid once per user",
// //     ],
// //   },
// //   {
// //     id: 3,
// //     title: "Student Special – Extra Baggage + Discount",
// //     airline: "Air India • Vistara",
// //     code: "STUDENT",
// //     discount: "₹1,500 + 10kg baggage",
// //     validity: "Valid till 30 June 2025",
// //     details: [
// //       "Valid student ID required",
// //       "Economy class only",
// //       "Non-transferable",
// //       "Select routes only",
// //     ],
// //   },
// //   {
// //     id: 4,
// //     title: "Senior Citizen Fare Discount",
// //     airline: "Air India",
// //     code: "SENIOR",
// //     discount: "Up to ₹2,500",
// //     validity: "No expiry",
// //     details: [
// //       "Passenger age must be 60+",
// //       "Domestic routes only",
// //       "Government ID required",
// //       "Limited seats",
// //     ],
// //   },
// //   {
// //     id: 5,
// //     title: "Bank Offer – Flat ₹3,000 OFF",
// //     airline: "All Airlines",
// //     code: "HDFC3000",
// //     discount: "₹3,000",
// //     validity: "Valid till 28 Feb 2025",
// //     details: [
// //       "HDFC credit & debit cards",
// //       "Min booking ₹10,000",
// //       "One transaction per card",
// //       "EMI excluded",
// //     ],
// //   },
// //   {
// //     id: 6,
// //     title: "Last Minute Deal – Save More",
// //     airline: "IndiGo • SpiceJet",
// //     code: "LASTFLY",
// //     discount: "Up to ₹1,800",
// //     validity: "Limited period",
// //     details: [
// //       "Travel within 7 days",
// //       "Limited seats",
// //       "Non-refundable",
// //       "No date change",
// //     ],
// //   },
// // ];

// // const SpecialOffers = () => {
// //   const navigate = useNavigate();

// //   return (
// //     <div className="offers-page">
// //       <h1>🔥 Flight Offers & Deals</h1>
// //       <p className="subtitle">
// //         Grab exclusive airline & bank offers before they expire
// //       </p>

// //       <div className="offers-grid">
// //         {offers.map((offer) => (
// //           <div
// //             key={offer.id}
// //             className={`offer-card ${offer.highlight ? "highlight" : ""}`}
// //           >
// //             {offer.highlight && <span className="badge">BEST DEAL</span>}

// //             <h3>{offer.title}</h3>
// //             <p className="airline">{offer.airline}</p>

// //             <div className="discount">{offer.discount}</div>

// //             <div className="code">
// //               Use Code <span>{offer.code}</span>
// //             </div>

// //             <ul>
// //               {offer.details.map((d, i) => (
// //                 <li key={i}>✔ {d}</li>
// //               ))}
// //             </ul>

// //             <div className="bottom">
// //               <span className="validity">{offer.validity}</span>
// //               <button onClick={() => navigate("/")}>
// //                 Book Now →
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       <style>{`
// //         .offers-page {
// //           padding: 60px 8%;
// //           background: linear-gradient(135deg, #eef3ff, #f8fbff);
// //           min-height: 100vh;
// //           font-family: Arial, sans-serif;
// //         }

// //         h1 {
// //           font-size: 2.1rem;
// //           margin-bottom: 8px;
// //           animation: fadeDown 0.6s ease;
// //         }

// //         .subtitle {
// //           color: #555;
// //           margin-bottom: 35px;
// //           animation: fadeDown 0.8s ease;
// //         }

// //         .offers-grid {
// //           display: grid;
// //           grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
// //           gap: 26px;
// //         }

// //         .offer-card {
// //           background: #fff;
// //           border-radius: 16px;
// //           padding: 22px;
// //           box-shadow: 0 15px 30px rgba(0,0,0,0.1);
// //           position: relative;
// //           transition: transform 0.35s ease, box-shadow 0.35s ease;
// //           animation: fadeUp 0.6s ease;
// //         }

// //         .offer-card:hover {
// //           transform: translateY(-10px) scale(1.02);
// //           box-shadow: 0 25px 45px rgba(0,0,0,0.15);
// //         }

// //         .highlight {
// //           border: 2px solid #0b5ed7;
// //           box-shadow: 0 0 0 rgba(11,94,215,0.6);
// //           animation: glow 2s infinite;
// //         }

// //         .badge {
// //           position: absolute;
// //           top: -12px;
// //           right: 16px;
// //           background: #ff9800;
// //           color: #000;
// //           padding: 6px 12px;
// //           font-size: 0.75rem;
// //           font-weight: bold;
// //           border-radius: 20px;
// //           animation: pulse 1.5s infinite;
// //         }

// //         .airline {
// //           font-size: 0.85rem;
// //           color: #666;
// //           margin-bottom: 10px;
// //         }

// //         .discount {
// //           font-size: 1.4rem;
// //           font-weight: bold;
// //           color: #0b5ed7;
// //           margin-bottom: 6px;
// //         }

// //         .code {
// //           font-size: 0.9rem;
// //           margin-bottom: 12px;
// //         }

// //         .code span {
// //           background: #0b5ed7;
// //           color: #fff;
// //           padding: 5px 12px;
// //           border-radius: 6px;
// //           font-weight: bold;
// //           margin-left: 6px;
// //           animation: pulse 1.8s infinite;
// //         }

// //         ul {
// //           list-style: none;
// //           padding: 0;
// //           font-size: 0.85rem;
// //           color: #444;
// //           margin-bottom: 16px;
// //         }

// //         li {
// //           margin-bottom: 6px;
// //         }

// //         .bottom {
// //           display: flex;
// //           justify-content: space-between;
// //           align-items: center;
// //         }

// //         .validity {
// //           font-size: 0.75rem;
// //           color: #777;
// //         }

// //         button {
// //           background: linear-gradient(135deg, #0b5ed7, #084298);
// //           color: #fff;
// //           border: none;
// //           padding: 10px 18px;
// //           border-radius: 25px;
// //           cursor: pointer;
// //           font-weight: bold;
// //           transition: transform 0.2s ease;
// //         }

// //         button:hover {
// //           transform: scale(1.08);
// //         }

// //         @keyframes fadeUp {
// //           from { opacity: 0; transform: translateY(30px); }
// //           to { opacity: 1; transform: translateY(0); }
// //         }

// //         @keyframes fadeDown {
// //           from { opacity: 0; transform: translateY(-20px); }
// //           to { opacity: 1; transform: translateY(0); }
// //         }

// //         @keyframes glow {
// //           0% { box-shadow: 0 0 0 rgba(11,94,215,0.6); }
// //           50% { box-shadow: 0 0 25px rgba(11,94,215,0.6); }
// //           100% { box-shadow: 0 0 0 rgba(11,94,215,0.6); }
// //         }

// //         @keyframes pulse {
// //           0% { transform: scale(1); }
// //           50% { transform: scale(1.08); }
// //           100% { transform: scale(1); }
// //         }
// //       `}</style>
// //     </div>
// //   );
// // };

// // export default SpecialOffers;








// // import React from "react";

// // const offers = Array.from({ length: 15 }).map((_, i) => ({
// //   id: i + 1,
// //   title: `Special Offer ${i + 1}`,
// //   airline: "Air India • Vistara • IndiGo",
// //   code: `CODE${i + 1}`,
// //   discount: `${(i + 1) * 100} OFF`,
// //   validity: `Valid till 30 Dec 2025`,
// //   highlight: i % 4 === 0, // every 4th card highlighted
// // }));

// // const SpecialOffersCarousel = () => {
// //   const goToSearch = () => {
// //     document.getElementById("flight-search")?.scrollIntoView({ behavior: "smooth" });
// //   };

// //   return (
// //     <section className="offers-section">
// //       <style>{`
// //         .offers-section {
// //           padding: 60px 6%;
// //           background: linear-gradient(135deg, #eef3ff, #f8fbff);
// //           overflow: hidden;
// //         }

// //         .header {
// //           text-align: center;
// //           margin-bottom: 40px;
// //         }

// //         .header h2 {
// //           font-size: 36px;
// //           font-weight: 900;
// //         }

// //         .header p {
// //           color: #555;
// //         }

// //         /* Carousel Wrapper */
// //         .offers-carousel {
// //           display: flex;
// //           width: max-content;
// //           animation: scroll 30s linear infinite;
// //         }

// //         .offer-card {
// //           min-width: 280px;
// //           background: rgba(255,255,255,0.18);
// //           backdrop-filter: blur(16px);
// //           border-radius: 20px;
// //           padding: 24px;
// //           margin-right: 24px;
// //           box-shadow: 0 18px 60px rgba(0,0,0,0.18);
// //           flex-shrink: 0;
// //           position: relative;
// //           transition: all 0.3s ease;
// //           cursor: pointer;
// //         }

// //         .offer-card:hover {
// //           transform: translateY(-8px) scale(1.05);
// //           box-shadow: 0 35px 90px rgba(0,0,0,0.25),
// //                       0 0 40px rgba(11,94,215,0.25);
// //         }

// //         .highlight {
// //           border: 2px solid #0b5ed7;
// //         }

// //         .badge {
// //           position: absolute;
// //           top: -10px;
// //           right: 14px;
// //           background: #ff9800;
// //           padding: 6px 12px;
// //           border-radius: 20px;
// //           font-size: 12px;
// //           font-weight: bold;
// //         }

// //         .title {
// //           font-weight: 700;
// //           margin-bottom: 6px;
// //           color: #0b1c3f;
// //         }

// //         .airline {
// //           font-size: 13px;
// //           color: #555;
// //           margin-bottom: 10px;
// //         }

// //         .discount {
// //           font-size: 20px;
// //           font-weight: 900;
// //           color: #0b5ed7;
// //         }

// //         .code {
// //           margin: 10px 0;
// //           font-size: 14px;
// //         }

// //         .code span {
// //           background: #0b5ed7;
// //           color: #fff;
// //           padding: 4px 10px;
// //           border-radius: 6px;
// //           margin-left: 6px;
// //         }

// //         .bottom {
// //           display: flex;
// //           justify-content: space-between;
// //           align-items: center;
// //           margin-top: 14px;
// //         }

// //         .validity {
// //           font-size: 12px;
// //           color: #777;
// //         }

// //         .btn {
// //           background: linear-gradient(135deg, #0b5ed7, #084298);
// //           color: #fff;
// //           border: none;
// //           padding: 8px 16px;
// //           border-radius: 20px;
// //           cursor: pointer;
// //           font-weight: bold;
// //         }

// //         /* Scroll Animation */
// //         @keyframes scroll {
// //           0% { transform: translateX(0); }
// //           100% { transform: translateX(-50%); }
// //         }

// //         @media(max-width:768px){
// //           .offers-section { padding: 50px 4%; }
// //           .offer-card { min-width: 240px; padding: 20px; margin-right: 16px; }
// //         }
// //       `}</style>

// //       <div className="header">
// //         <h2>Best Flight Deals & Offers</h2>
// //         <p>Limited-time discounts on domestic & international flights</p>
// //       </div>

// //       <div className="offers-carousel">
// //         {offers.concat(offers).map((offer, i) => (
// //           <div
// //             key={i}
// //             className={`offer-card ${offer.highlight ? "highlight" : ""}`}
// //           >
// //             {offer.highlight && <div className="badge">HOT DEAL</div>}

// //             <div className="title">{offer.title}</div>
// //             <div className="airline">{offer.airline}</div>

// //             <div className="discount">{offer.discount}</div>

// //             <div className="code">
// //               Use Code <span>{offer.code}</span>
// //             </div>

// //             <div className="bottom">
// //               <div className="validity">{offer.validity}</div>
// //               <button className="btn" onClick={goToSearch}>
// //                 Book
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </section>
// //   );
// // };

// // export default SpecialOffersCarousel;





// // import React from "react";

// // const offers = Array.from({ length: 15 }).map((_, i) => ({
// //   id: i + 1,
// //   title: `Special Offer ${i + 1}`,
// //   airline: "Air India • Vistara • IndiGo",
// //   code: `CODE${i + 1}`,
// //   discount: `${(i + 1) * 100} OFF`,
// //   validity: `Valid till 30 Dec 2025`,
// //   highlight: i % 4 === 0, // every 4th card highlighted
// // }));

// // const SpecialOffersDoubleLayer = () => {
// //   const goToSearch = () => {
// //     document.getElementById("flight-search")?.scrollIntoView({ behavior: "smooth" });
// //   };

// //   return (
// //     <section className="offers-section">
// //       <style>{`
// //         :root {
// //           --primary: #0b5ed7;
// //           --highlight: #ff9800;
// //           --glass-bg: rgba(255,255,255,0.18);
// //         }

// //         .offers-section {
// //           padding: 80px 6%;
// //           background: linear-gradient(135deg, #eef3ff, #f8fbff);
// //           overflow: hidden;
// //           position: relative;
// //         }

// //         .header {
// //           text-align: center;
// //           margin-bottom: 50px;
// //         }

// //         .header h2 {
// //           font-size: 36px;
// //           font-weight: 900;
// //         }

// //         .header p {
// //           color: #555;
// //         }

// //         /* Background graphics */
// //         .plane, .sparkle {
// //           position: absolute;
// //           font-size: 48px;
// //           opacity: 0.08;
// //           animation: float 12s linear infinite;
// //         }

// //         .plane {
// //           top: 10%;
// //           left: -60px;
// //         }

// //         .plane:nth-child(2) {
// //           top: 70%;
// //           left: -100px;
// //         }

// //         .sparkle {
// //           top: 30%;
// //           left: -30px;
// //           font-size: 24px;
// //           animation-duration: 16s;
// //         }

// //         @keyframes float {
// //           0% { transform: translateX(-100px); }
// //           100% { transform: translateX(120vw); }
// //         }

// //         /* Carousel layers */
// //         .carousel-layer {
// //           display: flex;
// //           width: max-content;
// //           animation: scroll-left 30s linear infinite;
// //         }

// //         .carousel-layer.reverse {
// //           animation: scroll-right 30s linear infinite;
// //         }

// //         /* Pause animation on hover */
// //         .offer-card:hover {
// //           animation-play-state: paused !important;
// //         }

// //         /* Scroll keyframes */
// //         @keyframes scroll-left {
// //           0% { transform: translateX(0); }
// //           100% { transform: translateX(-50%); }
// //         }
// //         @keyframes scroll-right {
// //           0% { transform: translateX(0); }
// //           100% { transform: translateX(50%); }
// //         }

// //         /* Offer cards */
// //         .offer-card {
// //           min-width: 280px;
// //           background: var(--glass-bg);
// //           backdrop-filter: blur(16px);
// //           border-radius: 20px;
// //           padding: 24px;
// //           margin-right: 24px;
// //           box-shadow: 0 18px 60px rgba(0,0,0,0.18);
// //           flex-shrink: 0;
// //           position: relative;
// //           cursor: pointer;
// //           transition: transform 0.3s ease, box-shadow 0.3s ease;
// //         }

// //         .offer-card:hover {
// //           transform: translateY(-8px) scale(1.05);
// //           box-shadow: 0 35px 90px rgba(0,0,0,0.25), 0 0 40px rgba(11,94,215,0.25);
// //         }

// //         .highlight {
// //           border: 2px solid var(--primary);
// //         }

// //         .badge {
// //           position: absolute;
// //           top: -10px;
// //           right: 14px;
// //           background: var(--highlight);
// //           padding: 6px 12px;
// //           border-radius: 20px;
// //           font-size: 12px;
// //           font-weight: bold;
// //         }

// //         .title {
// //           font-weight: 700;
// //           margin-bottom: 6px;
// //           color: #0b1c3f;
// //         }

// //         .airline {
// //           font-size: 13px;
// //           color: #555;
// //           margin-bottom: 10px;
// //         }

// //         .discount {
// //           font-size: 20px;
// //           font-weight: 900;
// //           color: var(--primary);
// //         }

// //         .code {
// //           margin: 10px 0;
// //           font-size: 14px;
// //         }

// //         .code span {
// //           background: var(--primary);
// //           color: #fff;
// //           padding: 4px 10px;
// //           border-radius: 6px;
// //           margin-left: 6px;
// //         }

// //         .bottom {
// //           display: flex;
// //           justify-content: space-between;
// //           align-items: center;
// //           margin-top: 14px;
// //         }

// //         .validity {
// //           font-size: 12px;
// //           color: #777;
// //         }

// //         .btn {
// //           background: linear-gradient(135deg, var(--primary), #084298);
// //           color: #fff;
// //           border: none;
// //           padding: 8px 16px;
// //           border-radius: 20px;
// //           cursor: pointer;
// //           font-weight: bold;
// //         }

// //         @media(max-width:768px){
// //           .offers-section { padding: 60px 4%; }
// //           .offer-card { min-width: 240px; padding: 20px; margin-right: 16px; }
// //         }
// //       `}</style>

// //       {/* Header */}
// //       <div className="header">
// //         <h2>Best Flight Deals & Offers</h2>
// //         <p>Limited-time discounts on domestic & international flights</p>
// //       </div>

// //       {/* Background graphics */}
// //       <div className="plane">✈️</div>
// //       <div className="plane">✈️</div>
// //       <div className="sparkle">✨</div>
// //       <div className="sparkle">✨</div>

// //       {/* First layer: scroll left */}
// //       <div className="carousel-layer">
// //         {offers.concat(offers).map((offer, i) => (
// //           <div
// //             key={`l1-${i}`}
// //             className={`offer-card ${offer.highlight ? "highlight" : ""}`}
// //             onMouseEnter={(e) => e.currentTarget.closest('.carousel-layer').style.animationPlayState = 'paused'}
// //             onMouseLeave={(e) => e.currentTarget.closest('.carousel-layer').style.animationPlayState = 'running'}
// //           >
// //             {offer.highlight && <div className="badge">HOT DEAL</div>}
// //             <div className="title">{offer.title}</div>
// //             <div className="airline">{offer.airline}</div>
// //             <div className="discount">{offer.discount}</div>
// //             <div className="code">Use Code <span>{offer.code}</span></div>
// //             <div className="bottom">
// //               <div className="validity">{offer.validity}</div>
// //               <button className="btn" onClick={goToSearch}>Book</button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Second layer: scroll right */}
// //       <div className="carousel-layer reverse" style={{ marginTop: "40px" }}>
// //         {offers.concat(offers).map((offer, i) => (
// //           <div
// //             key={`l2-${i}`}
// //             className={`offer-card ${offer.highlight ? "highlight" : ""}`}
// //             onMouseEnter={(e) => e.currentTarget.closest('.carousel-layer').style.animationPlayState = 'paused'}
// //             onMouseLeave={(e) => e.currentTarget.closest('.carousel-layer').style.animationPlayState = 'running'}
// //           >
// //             {offer.highlight && <div className="badge">HOT DEAL</div>}
// //             <div className="title">{offer.title}</div>
// //             <div className="airline">{offer.airline}</div>
// //             <div className="discount">{offer.discount}</div>
// //             <div className="code">Use Code <span>{offer.code}</span></div>
// //             <div className="bottom">
// //               <div className="validity">{offer.validity}</div>
// //               <button className="btn" onClick={goToSearch}>Book</button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </section>
// //   );
// // };

// // export default SpecialOffersDoubleLayer;







// import React, { useEffect, useRef, useState } from "react";

// const offers = Array.from({ length: 15 }).map((_, i) => ({
//   id: i + 1,
//   title: `Special Offer ${i + 1}`,
//   airline: "Air India • Vistara • IndiGo",
//   code: `CODE${i + 1}`,
//   discount: `${(i + 1) * 100} OFF`,
//   validity: `Valid till 30 Dec 2025`,
//   highlight: i % 4 === 0,
// }));

// const FlowingOffersTwoLines = () => {
//   const layer1Ref = useRef(null);
//   const layer2Ref = useRef(null);
//   const [paused, setPaused] = useState(false);

//   // Auto-scroll effect
//   useEffect(() => {
//     const speed = 1; // px per interval
//     const intervalTime = 20; // ms

//     const moveLayer = (layerRef, direction = -1) => {
//       if (!layerRef.current) return;
//       const layer = layerRef.current;
//       let scroll = 0;

//       const interval = setInterval(() => {
//         if (paused) return;
//         scroll += speed;
//         if (scroll >= layer.firstChild.offsetWidth) {
//           // Move first card to end
//           layer.appendChild(layer.firstChild);
//           scroll = 0;
//         }
//         layer.style.transform = `translateX(${direction * scroll}px)`;
//       }, intervalTime);

//       return interval;
//     };

//     const interval1 = moveLayer(layer1Ref, -1);
//     const interval2 = moveLayer(layer2Ref, 1);

//     return () => {
//       clearInterval(interval1);
//       clearInterval(interval2);
//     };
//   }, [paused]);

//   const goToSearch = () => {
//     document.getElementById("flight-search")?.scrollIntoView({ behavior: "smooth" });
//   };

//   return (
//     <section className="offers-section">
//       <style>{`
//         :root {
//           --primary: #0b5ed7;
//           --highlight: #ff9800;
//           --glass-bg: rgba(255,255,255,0.18);
//         }

//         .offers-section {
//           padding: 80px 6%;
//           background: linear-gradient(135deg, #eef3ff, #f8fbff);
//           overflow: hidden;
//           position: relative;
//         }

//         .header {
//           text-align: center;
//           margin-bottom: 50px;
//         }

//         .header h2 {
//           font-size: 36px;
//           font-weight: 900;
//         }

//         .header p {
//           color: #555;
//         }

//         .carousel-layer {
//           display: flex;
//           gap: 24px;
//           margin-bottom: 40px;
//           transform: translateX(0);
//           transition: transform 0.02s linear;
//         }

//         .offer-card {
//           min-width: 280px;
//           background: var(--glass-bg);
//           backdrop-filter: blur(16px);
//           border-radius: 20px;
//           padding: 24px;
//           box-shadow: 0 18px 60px rgba(0,0,0,0.18);
//           flex-shrink: 0;
//           position: relative;
//           cursor: pointer;
//           transition: transform 0.3s ease, box-shadow 0.3s ease;
//         }

//         .offer-card:hover {
//           transform: translateY(-8px) scale(1.05);
//           box-shadow: 0 35px 90px rgba(0,0,0,0.25), 0 0 40px rgba(11,94,215,0.25);
//         }

//         .highlight {
//           border: 2px solid var(--primary);
//         }

//         .badge {
//           position: absolute;
//           top: -10px;
//           right: 14px;
//           background: var(--highlight);
//           padding: 6px 12px;
//           border-radius: 20px;
//           font-size: 12px;
//           font-weight: bold;
//         }

//         .title {
//           font-weight: 700;
//           margin-bottom: 6px;
//           color: #0b1c3f;
//         }

//         .airline {
//           font-size: 13px;
//           color: #555;
//           margin-bottom: 10px;
//         }

//         .discount {
//           font-size: 20px;
//           font-weight: 900;
//           color: var(--primary);
//         }

//         .code {
//           margin: 10px 0;
//           font-size: 14px;
//         }

//         .code span {
//           background: var(--primary);
//           color: #fff;
//           padding: 4px 10px;
//           border-radius: 6px;
//           margin-left: 6px;
//         }

//         .bottom {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-top: 14px;
//         }

//         .validity {
//           font-size: 12px;
//           color: #777;
//         }

//         .btn {
//           background: linear-gradient(135deg, var(--primary), #084298);
//           color: #fff;
//           border: none;
//           padding: 8px 16px;
//           border-radius: 20px;
//           cursor: pointer;
//           font-weight: bold;
//         }

//         @media(max-width:768px){
//           .offers-section { padding: 60px 4%; }
//           .offer-card { min-width: 240px; padding: 20px; }
//         }
//       `}</style>

//       <div className="header">
//         <h2>Best Flight Deals & Offers</h2>
//         <p>Limited-time discounts on domestic & international flights</p>
//       </div>

//       {/* First Layer: Left → Right */}
//       <div
//         className="carousel-layer"
//         ref={layer1Ref}
//         onMouseEnter={() => setPaused(true)}
//         onMouseLeave={() => setPaused(false)}
//       >
//         {offers.concat(offers).map((offer, i) => (
//           <div key={`l1-${i}`} className={`offer-card ${offer.highlight ? "highlight" : ""}`}>
//             {offer.highlight && <div className="badge">HOT DEAL</div>}
//             <div className="title">{offer.title}</div>
//             <div className="airline">{offer.airline}</div>
//             <div className="discount">{offer.discount}</div>
//             <div className="code">Use Code <span>{offer.code}</span></div>
//             <div className="bottom">
//               <div className="validity">{offer.validity}</div>
//               <button className="btn" onClick={goToSearch}>Book</button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Second Layer: Right → Left */}
//       <div
//         className="carousel-layer"
//         ref={layer2Ref}
//         onMouseEnter={() => setPaused(true)}
//         onMouseLeave={() => setPaused(false)}
//       >
//         {offers.concat(offers).map((offer, i) => (
//           <div key={`l2-${i}`} className={`offer-card ${offer.highlight ? "highlight" : ""}`}>
//             {offer.highlight && <div className="badge">HOT DEAL</div>}
//             <div className="title">{offer.title}</div>
//             <div className="airline">{offer.airline}</div>
//             <div className="discount">{offer.discount}</div>
//             <div className="code">Use Code <span>{offer.code}</span></div>
//             <div className="bottom">
//               <div className="validity">{offer.validity}</div>
//               <button className="btn" onClick={goToSearch}>Book</button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default FlowingOffersTwoLines;















import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";


const offers = Array.from({ length: 15 }).map((_, i) => ({
  id: i + 1,
  title: `Special Offer ${i + 1}`,
  airline: "Air India • Vistara • IndiGo",
  code: `CODE${i + 1}`,
  discount: `${(i + 1) * 100} OFF`,
  validity: `Valid till 30 Dec 2025`,
  highlight: i % 4 === 0,
}));

const FlowingOffersTwoLines = () => {
  const layer1Ref = useRef(null);
  const layer2Ref = useRef(null);
  const [paused, setPaused] = useState(false);
  const navigate = useNavigate();

  // Auto-scroll effect
  useEffect(() => {
    const speed = 1; // px per interval
    const intervalTime = 20; // ms

    const moveLayer = (layerRef, direction = -1) => {
      if (!layerRef.current) return;
      const layer = layerRef.current;
      let scroll = 0;

      const interval = setInterval(() => {
        if (paused) return;
        scroll += speed;
        if (scroll >= layer.firstChild.offsetWidth) {
          // Move first card to end
          layer.appendChild(layer.firstChild);
          scroll = 0;
        }
        layer.style.transform = `translateX(${direction * scroll}px)`;
      }, intervalTime);

      return interval;
    };

    const interval1 = moveLayer(layer1Ref, -1);
    const interval2 = moveLayer(layer2Ref, 1);

    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
    };
  }, [paused]);

  const goToSearch = () => {
    // Example route: Mumbai to Delhi on 15 Jan 2026
    const from = "Mumbai";
    const to = "Delhi";
    const date = "2026-01-15";
    navigate("/results");
  };

  return (
    <section className="offers-section">
    
     
      <style>{`
        :root {
          --primary: #0b5ed7;
          --highlight: #ff9800;
          --glass-bg: rgba(255,255,255,0.18);
        }

        .offers-section {
          padding: 80px 6%;
          background: linear-gradient(135deg, #eef3ff, #f8fbff);
          overflow: hidden;
          position: relative;
        }

        .header {
          text-align: center;
          margin-bottom: 50px;
        }

        .header h2 {
          font-size: 36px;
          font-weight: 900;
        }

        .header p {
          color: #555;
        }

        .carousel-layer {
          display: flex;
          gap: 24px;
          margin-bottom: 40px;
          transform: translateX(0);
          transition: transform 0.02s linear;
        }

        .offer-card {
          min-width: 280px;
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 18px 60px rgba(0,0,0,0.18);
          flex-shrink: 0;
          position: relative;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .offer-card:hover {
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0 35px 90px rgba(0,0,0,0.25), 0 0 40px rgba(11,94,215,0.25);
        }

        .highlight {
          border: 2px solid var(--primary);
        }

        .badge {
          position: absolute;
          top: -10px;
          right: 14px;
          background: var(--highlight);
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: bold;
        }

        .title {
          font-weight: 700;
          margin-bottom: 6px;
          color: #0b1c3f;
        }

        .airline {
          font-size: 13px;
          color: #555;
          margin-bottom: 10px;
        }

        .discount {
          font-size: 20px;
          font-weight: 900;
          color: var(--primary);
        }

        .code {
          margin: 10px 0;
          font-size: 14px;
        }

        .code span {
          background: var(--primary);
          color: #fff;
          padding: 4px 10px;
          border-radius: 6px;
          margin-left: 6px;
        }

        .bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 14px;
        }

        .validity {
          font-size: 12px;
          color: #777;
        }

        .btn {
          background: linear-gradient(135deg, var(--primary), #084298);
          color: #fff;
          border: none;
          padding: 8px 16px;
          border-radius: 20px;
          cursor: pointer;
          font-weight: bold;
        }

        @media(max-width:768px){
          .offers-section { padding: 60px 4%; }
          .offer-card { min-width: 240px; padding: 20px; }
        }
      `}</style>

      <div className="header">
        <h2>Best Flight Deals & Offers</h2>
        <p>Limited-time discounts on domestic & international flights</p>
      </div>

      {/* First Layer: Left → Right */}
      <div
        className="carousel-layer"
        ref={layer1Ref}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {offers.concat(offers).map((offer, i) => (
          <div
            key={`l1-${i}`}
            className={`offer-card ${offer.highlight ? "highlight" : ""}`}
          >
            {offer.highlight && <div className="badge">HOT DEAL</div>}
            <div className="title">{offer.title}</div>
            <div className="airline">{offer.airline}</div>
            <div className="discount">{offer.discount}</div>
            <div className="code">
              Use Code <span>{offer.code}</span>
            </div>
            <div className="bottom">
              <div className="validity">{offer.validity}</div>
                            <button
  className="btn"
  onClick={() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login to book flights ✈️");
      navigate("/login");
      return;
    }

    navigate("/seats", { state: { flight: offer } });
  }}
>
  Book
</button>
            </div>
          </div>
        ))}
      </div>

      {/* Second Layer: Right → Left */}
      <div
        className="carousel-layer"
        ref={layer2Ref}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {offers.concat(offers).map((offer, i) => (
          <div
            key={`l2-${i}`}
            className={`offer-card ${offer.highlight ? "highlight" : ""}`}
          >
            {offer.highlight && <div className="badge">HOT DEAL</div>}
            <div className="title">{offer.title}</div>
            <div className="airline">{offer.airline}</div>
            <div className="discount">{offer.discount}</div>
            <div className="code">
              Use Code <span>{offer.code}</span>
            </div>
            <div className="bottom">
              <div className="validity">{offer.validity}</div>
              <button className="btn" onClick={goToSearch}>
                Book
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FlowingOffersTwoLines;
