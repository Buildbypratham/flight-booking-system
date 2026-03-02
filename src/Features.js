// import React from 'react';

// const Features = () => {
//   return (
//     <section className="features">
//       <style>{`
//         .features {
//           padding: 60px 8%;
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 40px;
//           text-align: center;
//           background: white;
//         }
//         .feature-item h3 {
//           color: #202124;
//           margin: 15px 0;
//         }
//         .feature-item p {
//           color: #70757a;
//           line-height: 1.6;
//         }
//         .icon-circle {
//           width: 60px;
//           height: 60px;
//           background: #e8f0fe;
//           color: #1a73e8;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin: 0 auto;
//           font-size: 24px;
//         }
//       `}</style>
//       <div className="feature-item">
//         <div className="icon-circle">🛡️</div>
//         <h3>Secure Booking</h3>
//         <p>Your data is protected by industry-leading security protocols.</p>
//       </div>
//       <div className="feature-item">
//         <div className="icon-circle">💰</div>
//         <h3>Best Price Guarantee</h3>
//         <p>Find a cheaper flight elsewhere? We will match the price.</p>
//       </div>
//       <div className="feature-item">
//         <div className="icon-circle">🎧</div>
//         <h3>24/7 Support</h3>
//         <p>Our dedicated team is here to help you at any time, anywhere.</p>
//       </div>
//     </section>
//   );
// };

// export default Features;




// import React, { useRef, useState, useEffect } from 'react';

// const TopReasons = () => {
//   const sliderRef = useRef(null);
//   const [centerIndex, setCenterIndex] = useState(0);

//   const reasons = [
//     { icon: '🛡️', title: 'Secure Booking', desc: 'Your data is protected by industry-leading security protocols.', img: 'https://images.unsplash.com/photo-1581091870620-54e6a0d80434?auto=format&fit=crop&w=600&q=80' },
//     { icon: '⏱️', title: 'On-Time Flights', desc: 'Timely departures and arrivals guaranteed.', img: 'https://images.unsplash.com/photo-1510015316340-5f91c94bbd9b?auto=format&fit=crop&w=600&q=80' },
//     { icon: '💺', title: 'Premium Comfort', desc: 'Spacious seating with top-class amenities.', img: 'https://images.unsplash.com/photo-1582719478250-4c07a0eab849?auto=format&fit=crop&w=600&q=80' },
//     { icon: '🎁', title: 'Exclusive Offers', desc: 'Special discounts and loyalty rewards.', img: 'https://images.unsplash.com/photo-1600705975141-8c69ffcb68cd?auto=format&fit=crop&w=600&q=80' },
//     { icon: '🌎', title: 'Global Destinations', desc: 'Fly to 100+ destinations worldwide.', img: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=600&q=80' },
//     { icon: '🎧', title: '24/7 Support', desc: 'Dedicated support anytime, anywhere.', img: 'https://images.unsplash.com/photo-1612831455544-1840fbb126d6?auto=format&fit=crop&w=600&q=80' },
//   ];

//   const scrollToIndex = (index) => {
//     const slider = sliderRef.current;
//     const cardWidth = slider.children[0].offsetWidth + 15; // smaller gap
//     slider.scrollTo({ left: cardWidth * index, behavior: 'smooth' });
//   };

//   const handleScroll = () => {
//     const children = sliderRef.current.children;
//     const sliderCenter = sliderRef.current.offsetWidth / 2 + sliderRef.current.scrollLeft;
//     let closestIndex = 0;
//     let minDistance = Infinity;
//     Array.from(children).forEach((child, i) => {
//       const childCenter = child.offsetLeft + child.offsetWidth / 2;
//       const distance = Math.abs(sliderCenter - childCenter);
//       if (distance < minDistance) {
//         minDistance = distance;
//         closestIndex = i;
//       }
//     });
//     setCenterIndex(closestIndex);
//   };

//   useEffect(() => {
//     const slider = sliderRef.current;
//     slider.addEventListener('scroll', handleScroll);
//     handleScroll();
//     return () => slider.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <section className="top-reasons">
//       <style>{`
//         .top-reasons {
//           padding: 40px 6%;
//           background: #f4f7fe;
//         }

//         .section-header {
//           text-align: center;
//           margin-bottom: 20px;
//         }

//         .section-header h2 {
//           font-size: 24px;
//           font-weight: 800;
//           color: #202124;
//         }

//         .section-header p {
//           font-size: 13px;
//           color: #5f6368;
//         }

//         .carousel-wrapper {
//           display: flex;
//           align-items: center;
//           position: relative;
//         }

//         .carousel {
//           display: flex;
//           gap: 15px;
//           overflow-x: auto;
//           scroll-behavior: smooth;
//           flex: 1;
//           padding: 10px 0;
//         }

//         .carousel::-webkit-scrollbar { display: none; }

//         .reason-card {
//           flex-shrink: 0;
//           width: 180px;
//           height: 200px;
//           border-radius: 16px;
//           padding: 12px;
//           display: flex;
//           flex-direction: column;
//           justify-content: flex-end;
//           color: white;
//           background-size: cover;
//           background-position: center;
//           position: relative;
//           transition: transform 0.5s ease, box-shadow 0.5s ease;
//         }

//         .reason-card::before {
//           content: '';
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.2));
//           border-radius: 16px;
//         }

//         .reason-card-content {
//           position: relative;
//           z-index: 2;
//         }

//         .icon-circle {
//           width: 40px;
//           height: 40px;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 20px;
//           background: rgba(255,255,255,0.7);
//           margin-bottom: 8px;
//           transition: transform 0.3s ease;
//         }

//         .reason-card:hover .icon-circle {
//           transform: scale(1.15) rotate(10deg);
//         }

//         .reason-card h3 {
//           font-size: 16px;
//           font-weight: 700;
//           margin: 0 0 4px 0;
//         }

//         .reason-card p {
//           font-size: 12px;
//           line-height: 1.3;
//           color: #f3f3f3;
//         }

//         .arrow-btn {
//           background: rgba(0,0,0,0.1);
//           border: none;
//           color: #202124;
//           font-size: 24px;
//           cursor: pointer;
//           padding: 6px;
//           border-radius: 50%;
//           margin: 0 5px;
//           transition: background 0.3s;
//         }

//         .arrow-btn:hover { background: rgba(0,0,0,0.2); }

//         @media (max-width: 768px) {
//           .reason-card { width: 140px; height: 160px; }
//           .icon-circle { width: 36px; height: 36px; font-size: 18px; }
//         }
//       `}</style>

//       <div className="section-header">
//         <h2>Why Fly With Us?</h2>
//         <p>Scroll or click arrows to explore our top reasons</p>
//       </div>

//       <div className="carousel-wrapper">
//         <button className="arrow-btn" onClick={() => scrollToIndex(Math.max(centerIndex - 1, 0))}>‹</button>

//         <div className="carousel" ref={sliderRef}>
//           {reasons.map((reason, index) => {
//             const scale = index === centerIndex ? 1.1 : 1;
//             const zIndex = index === centerIndex ? 2 : 1;
//             return (
//               <div
//                 key={index}
//                 className="reason-card"
//                 style={{ backgroundImage: `url(${reason.img})`, transform: `scale(${scale})`, zIndex }}
//               >
//                 <div className="reason-card-content">
//                   <div className="icon-circle">{reason.icon}</div>
//                   <h3>{reason.title}</h3>
//                   <p>{reason.desc}</p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         <button className="arrow-btn" onClick={() => scrollToIndex(Math.min(centerIndex + 1, reasons.length - 1))}>›</button>
//       </div>
//     </section>
//   );
// };

// export default TopReasons;














// import React, { useRef, useState, useEffect } from 'react';

// const TopReasons = () => {
//   const sliderRef = useRef(null);
//   const [centerIndex, setCenterIndex] = useState(0);

//   const reasons = [
//     { icon: '🛡️', title: 'Secure Payments', desc: '256-bit SSL encryption & PCI-DSS compliant', img: 'https://images.unsplash.com/photo-1581091870620-54e6a0d80434' },
//     { icon: '💸', title: 'Best Price Guarantee', desc: 'Get the lowest fares or we refund the difference', img: 'https://images.unsplash.com/photo-1510015316340-5f91c94bbd9b' },
//     { icon: '⏱️', title: 'On-Time Flights', desc: 'Real-time airline data & punctual schedules', img: 'https://images.unsplash.com/photo-1582719478250-4c07a0eab849' },
//     { icon: '🎫', title: 'Easy Cancellations', desc: 'Instant refund tracking & flexible changes', img: 'https://images.unsplash.com/photo-1600705975141-8c69ffcb68cd' },
//     { icon: '🌍', title: 'Global Coverage', desc: '100+ domestic & international destinations', img: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d' },
//     { icon: '🎧', title: '24×7 Customer Support', desc: 'Dedicated travel experts at your service', img: 'https://images.unsplash.com/photo-1612831455544-1840fbb126d6' },
//   ];

//   const badges = [
//     'Lowest Fare Promise',
//     'Instant E-Tickets',
//     'GST Invoice Available',
//     'Trusted by 1M+ Travelers',
//     'Multiple Payment Options',
//     'No Hidden Charges',
//   ];

//   const scrollToIndex = (index) => {
//     const slider = sliderRef.current;
//     const cardWidth = slider.children[0].offsetWidth + 20;
//     slider.scrollTo({ left: cardWidth * index, behavior: 'smooth' });
//   };

//   const handleScroll = () => {
//     const children = sliderRef.current.children;
//     const sliderCenter = sliderRef.current.offsetWidth / 2 + sliderRef.current.scrollLeft;
//     let closestIndex = 0;
//     let minDistance = Infinity;

//     Array.from(children).forEach((child, i) => {
//       const childCenter = child.offsetLeft + child.offsetWidth / 2;
//       const distance = Math.abs(sliderCenter - childCenter);
//       if (distance < minDistance) {
//         minDistance = distance;
//         closestIndex = i;
//       }
//     });
//     setCenterIndex(closestIndex);
//   };

//   useEffect(() => {
//     const slider = sliderRef.current;
//     slider.addEventListener('scroll', handleScroll);
//     handleScroll();
//     return () => slider.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <section className="why-us">
//       <style>{`
//         .why-us {
//           padding: 80px 6%;
//           background: #ffffff;
//         }

//         .header {
//           text-align: center;
//           margin-bottom: 45px;
//         }

//         .header h2 {
//           font-size: 34px;
//           font-weight: 900;
//         }

//         .header p {
//           color: #555;
//           margin-top: 6px;
//         }

//         .carousel {
//           display: flex;
//           gap: 20px;
//           overflow-x: auto;
//           scroll-behavior: smooth;
//           padding: 10px 0;
//         }

//         .carousel::-webkit-scrollbar { display: none; }

//         .card {
//           flex-shrink: 0;
//           width: 220px;
//           height: 260px;
//           border-radius: 18px;
//           background-size: cover;
//           background-position: center;
//           position: relative;
//           color: white;
//           transition: transform 0.4s ease;
//         }

//         .card::before {
//           content: '';
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.3));
//           border-radius: 18px;
//         }

//         .content {
//           position: relative;
//           z-index: 2;
//           padding: 18px;
//           display: flex;
//           flex-direction: column;
//           justify-content: flex-end;
//           height: 100%;
//         }

//         .icon {
//           font-size: 26px;
//           background: rgba(255,255,255,0.75);
//           width: 44px;
//           height: 44px;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 10px;
//         }

//         .card h3 {
//           font-size: 16px;
//           font-weight: 800;
//         }

//         .card p {
//           font-size: 13px;
//           opacity: 0.9;
//         }

//         .arrows {
//           display: flex;
//           justify-content: center;
//           gap: 10px;
//           margin-top: 12px;
//         }

//         .arrow {
//           background: #f1f3f6;
//           border: none;
//           padding: 6px 12px;
//           border-radius: 20px;
//           cursor: pointer;
//         }

//         .badges {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
//           gap: 14px;
//           margin-top: 40px;
//         }

//         .badge {
//           background: #f4f7fe;
//           border-radius: 14px;
//           padding: 14px;
//           text-align: center;
//           font-size: 14px;
//           font-weight: 600;
//         }
//       `}</style>

//       <div className="header">
//         <h2>Why Book With Sky Booker?</h2>
//         <p>Trusted by millions of travelers worldwide</p>
//       </div>

//       <div className="carousel" ref={sliderRef}>
//         {reasons.map((r, i) => (
//           <div
//             key={i}
//             className="card"
//             style={{
//               backgroundImage: `url(${r.img})`,
//               transform: `scale(${i === centerIndex ? 1.12 : 1})`,
//             }}
//           >
//             <div className="content">
//               <div className="icon">{r.icon}</div>
//               <h3>{r.title}</h3>
//               <p>{r.desc}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* <div className="arrows">
//         <button className="arrow" onClick={() => scrollToIndex(Math.max(centerIndex - 1, 0))}>‹</button>
//         <button className="arrow" onClick={() => scrollToIndex(Math.min(centerIndex + 1, reasons.length - 1))}>›</button>
//       </div> */}

//       <div className="badges">
//         {badges.map((b, i) => (
//           <div key={i} className="badge">✔ {b}</div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default TopReasons;













// import React, { useEffect, useRef } from "react";

// // Replace these image paths with your actual images
// const reasons = [
//   { img: "/images/secure-payments.png", title: "Secure Payments", desc: "256-bit SSL encryption & PCI-DSS compliant transactions" },
//   { img: "/images/best-price.png", title: "Best Price Guarantee", desc: "Find a lower price? We refund the difference" },
//   { img: "/images/on-time.png", title: "On-Time Flights", desc: "Real-time airline data & punctual schedules" },
//   { img: "/images/easy-cancel.png", title: "Easy Cancellation", desc: "Instant refunds & flexible booking options" },
//   { img: "/images/24-7-support.png", title: "24/7 Support", desc: "Dedicated customer service for your convenience" },
//   { img: "/images/mobile-app.png", title: "Mobile App", desc: "Book and manage your trips anytime, anywhere" },
// ];

// const TopReasons = () => {
//   const scrollRef = useRef(null);

//   // Auto-scroll every 5 seconds
//   useEffect(() => {
//     const container = scrollRef.current;
//     let scrollInterval;

//     const startAutoScroll = () => {
//       scrollInterval = setInterval(() => {
//         if (container) {
//           const scrollWidth = container.scrollWidth;
//           const clientWidth = container.clientWidth;
//           if (container.scrollLeft + clientWidth >= scrollWidth - 1) {
//             container.scrollTo({ left: 0, behavior: "smooth" });
//           } else {
//             container.scrollBy({ left: clientWidth, behavior: "smooth" });
//           }
//         }
//       }, 5000);
//     };

//     startAutoScroll();

//     // Pause on hover
//     const handleMouseEnter = () => clearInterval(scrollInterval);
//     const handleMouseLeave = startAutoScroll;

//     container.addEventListener("mouseenter", handleMouseEnter);
//     container.addEventListener("mouseleave", handleMouseLeave);

//     return () => {
//       clearInterval(scrollInterval);
//       container.removeEventListener("mouseenter", handleMouseEnter);
//       container.removeEventListener("mouseleave", handleMouseLeave);
//     };
//   }, []);

//   // Manual scroll buttons
//   const scrollLeft = () => {
//     scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
//   };
//   const scrollRight = () => {
//     scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
//   };

//   return (
//     <section className="why-sky">
//       <div className="why-header">
//         <h2>Why Book With Sky Booker?</h2>
//         <p>Trusted by millions of travelers worldwide</p>
//       </div>

//       <div className="carousel-wrapper">
//         <button className="scroll-btn left" onClick={scrollLeft}>&lt;</button>
//         <div className="why-grid" ref={scrollRef}>
//           {reasons.map((r, i) => (
//             <div className="why-card" key={i}>
//               <div className="why-icon">
//                 <img
//                   src={r.img}
//                   alt={r.title}
//                   onError={(e) => { e.target.src = "/images/fallback-icon.png"; }}
//                 />
//               </div>
//               <h3>{r.title}</h3>
//               <p>{r.desc}</p>
//             </div>
//           ))}
//         </div>
//         <button className="scroll-btn right" onClick={scrollRight}>&gt;</button>
//       </div>

//       <style>{`
//         .why-sky {
//           padding: 80px 6%;
//           background: linear-gradient(180deg,#f8fbff,#eef4ff);
//         }

//         .why-header {
//           text-align: center;
//           margin-bottom: 60px;
//         }

//         .why-header h2 {
//           font-size: 42px;
//           font-weight: 900;
//           color: #0b1c3f;
//         }

//         .why-header p {
//           margin-top: 10px;
//           color: #5f6f8a;
//           font-size: 16px;
//         }

//         .carousel-wrapper {
//           position: relative;
//         }

//         .why-grid {
//           display: flex;
//           gap: 30px;
//           overflow-x: auto;
//           scroll-behavior: smooth;
//           padding-bottom: 20px;
//           scrollbar-width: thin;
//         }

//         .why-grid::-webkit-scrollbar {
//           height: 8px;
//         }
//         .why-grid::-webkit-scrollbar-track {
//           background: #f1f1f1;
//         }
//         .why-grid::-webkit-scrollbar-thumb {
//           background: #888;
//           border-radius: 4px;
//         }
//         .why-grid::-webkit-scrollbar-thumb:hover {
//           background: #555;
//         }

//         /* Modern gradient cards */
//         .why-card {
//           flex: 0 0 280px;
//           background: linear-gradient(135deg, #6bb7ff 0%, #4a91f2 100%);
//           border-radius: 20px;
//           padding: 30px 25px;
//           text-align: center;
//           box-shadow: 0 15px 50px rgba(11,94,215,.2);
//           transition: transform 0.4s ease, box-shadow 0.4s ease, background 0.5s ease;
//           cursor: pointer;
//           color: white;
//         }

//         .why-card:hover {
//           transform: translateY(-10px);
//           box-shadow: 0 25px 70px rgba(11,94,215,.3);
//           background: linear-gradient(135deg, #4a91f2 0%, #6bb7ff 100%);
//         }

//         .why-icon {
//           width: 90px;
//           height: 90px;
//           margin: 0 auto 20px auto;
//         }

//         .why-icon img {
//           width: 100%;
//           height: 100%;
//           object-fit: contain;
//           display: block;
//         }

//         .why-card h3 {
//           font-size: 20px;
//           font-weight: 800;
//           margin-bottom: 12px;
//         }

//         .why-card p {
//           font-size: 14px;
//           line-height: 1.7;
//         }

//         /* Scroll buttons */
//         .scroll-btn {
//           position: absolute;
//           top: 50%;
//           transform: translateY(-50%);
//           background: rgba(11,94,215,0.8);
//           border: none;
//           color: white;
//           font-size: 24px;
//           width: 45px;
//           height: 45px;
//           border-radius: 50%;
//           cursor: pointer;
//           z-index: 10;
//           transition: 0.3s;
//         }
//         .scroll-btn:hover {
//           background: #0b5ed7;
//         }
//         .scroll-btn.left {
//           left: -20px;
//         }
//         .scroll-btn.right {
//           right: -20px;
//         }

//         @media(max-width:768px){
//           .why-header h2 { font-size: 32px; }
//           .why-grid { gap: 20px; }
//           .why-card { flex: 0 0 230px; padding: 25px 20px; }
//           .why-icon { width: 70px; height: 70px; margin-bottom: 15px; }
//           .scroll-btn { display: none; }
//         }

//         @media(max-width:480px){
//           .why-grid { gap: 15px; }
//           .why-card { flex: 0 0 200px; padding: 20px 15px; }
//           .why-icon { width: 60px; height: 60px; margin-bottom: 10px; }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default TopReasons;

















import React, { useEffect, useRef, useState } from "react";

// Replace these image paths with your actual images
const reasons = [

  {
    img: "https://thumbs.dreamstime.com/b/secure-icon-white-background-51433787.jpg",
    title: "Secure Payments",
    desc: "256-bit SSL encryption & PCI-DSS compliant transactions",
  },
  {
    img: "https://thumbs.dreamstime.com/b/best-price-guarantee-vector-stamp-33148151.jpg",
    title: "Best Price Guarantee",
    desc: "Find a lower price? We refund the difference",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIZUliGCMQfwAyQ8Ok8AeLgcsOrV7q3K7wdw&s",
    title: "On-Time Flights",
    desc: "Real-time airline data & punctual schedules",
  },
  {
    img: "https://thumbs.dreamstime.com/z/free-cancellation-vector-rubber-stamp-isolated-white-background-226340739.jpg",
    title: "Easy Cancellation",
    desc: "Instant refunds & flexible booking options",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBFsdOeUhgVNacsNSHrlSbFpr0r1SgPHwU1w&s",
    title: "24/7 Support",
    desc: "Dedicated customer service for your convenience",
  },
  {
    img: "https://cdn-icons-png.freepik.com/512/4808/4808931.png",
    title: "Mobile App",
    desc: "Book and manage your trips anytime, anywhere",
  },

];

const TopReasons = () => {
  const scrollRef = useRef(null);

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const container = scrollRef.current;
        const scrollWidth = container.scrollWidth;
        const clientWidth = container.clientWidth;
        if (container.scrollLeft + clientWidth >= scrollWidth) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollBy({ left: clientWidth, behavior: "smooth" });
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="why-sky">
      <div className="why-header">
        <h2>Why Book With Sky Booker?</h2>
        <p>Trusted by millions of travelers worldwide</p>
      </div>

      <div className="why-grid" ref={scrollRef}>
        {reasons.map((r, i) => (
          <div className="why-card" key={i}>
            <div className="why-icon">
              <img src={r.img} alt={r.title} />
            </div>
            <h3>{r.title}</h3>
            <p>{r.desc}</p>
          </div>
        ))}
      </div>

      <style>{`
        .why-sky {
          padding: 80px 6%;
          background: linear-gradient(180deg,#f8fbff,#eef4ff);
        }

        .why-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .why-header h2 {
          font-size: 42px;
          font-weight: 900;
          color: #0b1c3f;
        }

        .why-header p {
          margin-top: 10px;
          color: #5f6f8a;
          font-size: 16px;
        }

        .why-grid {
          display: flex;
          gap: 30px;
          overflow-x: auto;
          scroll-behavior: smooth;
          padding-bottom: 20px;
        }

        .why-grid::-webkit-scrollbar {
          height: 8px;
        }
        .why-grid::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .why-grid::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 4px;
        }
        .why-grid::-webkit-scrollbar-thumb:hover {
          background: #555;
        }

        .why-card {
          flex: 0 0 280px;
          background: white;
          border-radius: 20px;
          padding: 30px 25px;
          text-align: center;
          box-shadow: 0 15px 50px rgba(11,94,215,.1);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          cursor: pointer;
        }

        .why-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 25px 70px rgba(11,94,215,.2);
        }

        .why-icon {
          width: 90px;
          height: 90px;
          margin: 0 auto 20px auto;
        }

        .why-icon img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        .why-card h3 {
          font-size: 20px;
          font-weight: 800;
          color: #0b1c3f;
          margin-bottom: 12px;
        }

        .why-card p {
          color: #5f6f8a;
          font-size: 14px;
          line-height: 1.7;
        }

        @media(max-width:768px){
          .why-header h2 { font-size: 32px; }
          .why-grid { gap: 20px; }
          .why-card { flex: 0 0 230px; padding: 25px 20px; }
          .why-icon { width: 70px; height: 70px; margin-bottom: 15px; }
        }

        @media(max-width:480px){
          .why-grid { gap: 15px; }
          .why-card { flex: 0 0 200px; padding: 20px 15px; }
          .why-icon { width: 60px; height: 60px; margin-bottom: 10px; }
        }
      `}</style>
    </section>
  );
};

export default TopReasons;
