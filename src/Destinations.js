// // src/components/Destinations.jsx
// import React from 'react';

// const Destinations = () => {
//   const cities = [
//     { id: 1, name: 'Santorini', country: 'Greece', price: '$840', img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80' },
//     { id: 2, name: 'Bali', country: 'Indonesia', price: '$620', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80' },
//     { id: 3, name: 'Swiss Alps', country: 'Switzerland', price: '$950', img: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=600&q=80' }
//   ];

//   return (
//     <div className="dest-section">
//       <style>{`
//         .dest-section { padding: 0 8%; }
//         .section-header { margin-bottom: 40px; }
//         .section-header h2 { font-size: 32px; color: #202124; margin-bottom: 10px; }
        
//         .dest-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 30px;
//         }

//         .card {
//           position: relative;
//           border-radius: 20px;
//           overflow: hidden;
//           height: 400px;
//           cursor: pointer;
//         }

//         .card img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           transition: transform 0.6s cubic-bezier(0.33, 1, 0.68, 1);
//         }

//         .card:hover img { transform: scale(1.1); }

//         .overlay {
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%);
//           display: flex;
//           flex-direction: column;
//           justify-content: flex-end;
//           padding: 30px;
//           color: white;
//         }

//         .overlay h3 { font-size: 24px; margin: 0; font-weight: 700; }
//         .overlay p { font-size: 14px; opacity: 0.8; margin-top: 5px; }
//         .price-tag {
//           margin-top: 15px;
//           background: rgba(255,255,255,0.2);
//           backdrop-filter: blur(5px);
//           width: fit-content;
//           padding: 5px 15px;
//           border-radius: 50px;
//           font-size: 14px;
//           font-weight: 600;
//         }
//       `}</style>

//       <div className="section-header">
//         <h2>Unmissable Destinations</h2>
//         <p style={{color: '#5f6368'}}>Hand-picked places for your next getaway.</p>
//       </div>

//       <div className="dest-grid">
//         {cities.map(city => (
//           <div key={city.id} className="card">
//             <img src={city.img} alt={city.name} />
//             <div className="overlay">
//               <h3>{city.name}</h3>
//               <p>{city.country}</p>
//               <div className="price-tag">From {city.price}</div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Destinations;






// import React, { useRef, useState, useEffect } from 'react';

// const Destinations = () => {
//   const sliderRef = useRef(null);
//   const [centerIndex, setCenterIndex] = useState(0);

//   const cities = [
//     { id: 1, name: 'Paris', country: 'France', price: '₹65,000', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34' },
//     { id: 2, name: 'Dubai', country: 'UAE', price: '₹48,000', img: 'https://images.unsplash.com/photo-1526495124232-a04e1849168c' },
//     { id: 3, name: 'Bali', country: 'Indonesia', price: '₹42,000', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4' },
//     { id: 4, name: 'London', country: 'UK', price: '₹72,000', img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e' },
//     { id: 5, name: 'Rome', country: 'Italy', price: '₹58,000', img: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443' },
//     { id: 6, name: 'New York', country: 'USA', price: '₹75,000', img: 'https://images.unsplash.com/photo-1549924231-f129b911e442' },
//     { id: 7, name: 'Singapore', country: 'Singapore', price: '₹40,000', img: 'https://images.unsplash.com/photo-1508964942454-1a56651d54ac' },
//     { id: 8, name: 'Tokyo', country: 'Japan', price: '₹68,000', img: 'https://images.unsplash.com/photo-1549693578-d683be217e58' },
//     { id: 9, name: 'Sydney', country: 'Australia', price: '₹82,000', img: 'https://images.unsplash.com/photo-1506973035872-a4f23ef3d9a1' },
//     { id: 10, name: 'Istanbul', country: 'Turkey', price: '₹55,000', img: 'https://images.unsplash.com/photo-1549640376-1ed14b3c5f1d' },
//     { id: 11, name: 'Bangkok', country: 'Thailand', price: '₹38,000', img: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365' },
//     { id: 12, name: 'Zurich', country: 'Switzerland', price: '₹90,000', img: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb' }
//   ];

//   // Scroll to card by index
//   const scrollToIndex = (index) => {
//     const slider = sliderRef.current;
//     const cardWidth = slider.children[0].offsetWidth + 35; // card width + gap
//     slider.scrollTo({ left: cardWidth * index, behavior: 'smooth' });
//   };

//   // Update center card index on scroll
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
//     handleScroll(); // initial
//     return () => slider.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <section className="dest-section">
//       <style>{`
//         .dest-section {
//           padding: 80px 6%;
//           background: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)),
//                       url("https://images.unsplash.com/photo-1436491865332-7a61a109cc05");
//           background-size: cover;
//           background-position: center;
//           color: white;
//         }

//         .section-header { text-align: center; margin-bottom: 40px; }
//         .section-header h2 { font-size: 36px; font-weight: 900; }
//         .section-header p { opacity: 0.85; font-size: 16px; }

//         .carousel-wrapper { position: relative; display: flex; align-items: center; }
//         .carousel {
//           display: flex;
//           gap: 35px;
//           overflow-x: auto;
//           scroll-behavior: smooth;
//           padding: 20px 0;
//           flex: 1;
//         }
//         .carousel::-webkit-scrollbar { display: none; }

//         .card {
//           flex-shrink: 0;
//           width: 250px;
//           height: 360px;
//           border-radius: 22px;
//           overflow: hidden;
//           position: relative;
//           transition: transform 0.5s ease, box-shadow 0.5s ease;
//         }

//         .card img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s ease; }
//         .card:hover img { transform: scale(1.05); }

//         .overlay {
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(to top, rgba(0,0,0,0.75), transparent 60%);
//           display: flex;
//           flex-direction: column;
//           justify-content: flex-end;
//           padding: 20px;
//         }
//         .overlay h3 { font-size: 22px; font-weight: 800; }
//         .overlay p { font-size: 14px; opacity: 0.85; margin-top: 4px; }
//         .price-tag {
//           margin-top: 10px;
//           background: rgba(255,255,255,0.25);
//           backdrop-filter: blur(6px);
//           width: fit-content;
//           padding: 5px 15px;
//           border-radius: 50px;
//           font-size: 14px;
//           font-weight: 700;
//         }

//         /* Arrows */
//         .arrow-btn {
//           background: rgba(255,255,255,0.2);
//           border: none;
//           color: white;
//           font-size: 30px;
//           cursor: pointer;
//           padding: 10px;
//           border-radius: 50%;
//           margin: 0 10px;
//           transition: background 0.3s;
//         }
//         .arrow-btn:hover { background: rgba(255,255,255,0.5); }
//       `}</style>

//       <div className="section-header">
//         <h2>Top International Destinations</h2>
//         <p>Use arrows or scroll to see featured destinations</p>
//       </div>

//       <div className="carousel-wrapper">
       
// <button
//   className="arrow-btn"
//   onClick={() => {
//     const slider = sliderRef.current;
//     const cardWidth = slider.children[0].offsetWidth + 35; // card width + gap
//     slider.scrollBy({ left: -cardWidth, behavior: 'smooth' });
//   }}
// >
//   ‹
// </button>




//         <div className="carousel" ref={sliderRef}>
//           {cities.map((city, index) => {
//             const scale = index === centerIndex ? 1.25 : 1; // center zoom
//             const zIndex = index === centerIndex ? 2 : 1;
//             return (
//               <div key={city.id} className="card" style={{ transform: `scale(${scale})`, zIndex }}>
//                 <img src={city.img} alt={city.name} />
//                 <div className="overlay">
//                   <h3>{city.name}</h3>
//                   <p>{city.country}</p>
//                   <div className="price-tag">From {city.price}</div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         <button className="arrow-btn" onClick={() => scrollToIndex(Math.min(centerIndex + 1, cities.length - 1))}>
//           ›
//         </button>
//       </div>
//     </section>
//   );
// };

// export default Destinations;




//////////////////////////////////////////////////////////////////




// import React, { useRef, useState, useEffect } from 'react';

// const Destinations = () => {
//   const sliderRef = useRef(null);
//   const [centerIndex, setCenterIndex] = useState(0);

//   const routes = [
//     { id: 1, from: 'Mumbai', to: 'Paris', country: 'France', price: '₹65,000', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34' },
//     { id: 2, from: 'Delhi', to: 'Dubai', country: 'UAE', price: '₹48,000', img: 'https://images.unsplash.com/photo-1526495124232-a04e1849168c' },
//     { id: 3, from: 'Bangalore', to: 'Bali', country: 'Indonesia', price: '₹42,000', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4' },
//     { id: 4, from: 'Mumbai', to: 'London', country: 'UK', price: '₹72,000', img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e' },
//     { id: 5, from: 'Delhi', to: 'Rome', country: 'Italy', price: '₹58,000', img: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443' },
//     { id: 6, from: 'Mumbai', to: 'New York', country: 'USA', price: '₹75,000', img: 'https://images.unsplash.com/photo-1549924231-f129b911e442' },
//     { id: 7, from: 'Chennai', to: 'Singapore', country: 'Singapore', price: '₹40,000', img: 'https://images.unsplash.com/photo-1508964942454-1a56651d54ac' },
//     { id: 8, from: 'Delhi', to: 'Tokyo', country: 'Japan', price: '₹68,000', img: 'https://images.unsplash.com/photo-1549693578-d683be217e58' },
//   ];

//   const scrollToIndex = (index) => {
//     const slider = sliderRef.current;
//     const cardWidth = slider.children[0].offsetWidth + 35;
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

//   const goToSearch = () => {
//     document.getElementById('flight-search')?.scrollIntoView({ behavior: 'smooth' });
//   };

//   return (
//     <section className="dest-section">
//       <style>{`
//         .dest-section {
//           padding: 90px 6%;
//           background: linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)),
//                       url("https://images.unsplash.com/photo-1436491865332-7a61a109c0f3");
//           background-size: cover;
//           background-position: center;
//           color: white;
//         }

//         .section-header { text-align: center; margin-bottom: 50px; }
//         .section-header h2 { font-size: 38px; font-weight: 900; }
//         .section-header p { opacity: 0.85; }

//         .carousel-wrapper { display: flex; align-items: center; }
//         .carousel {
//           display: flex;
//           gap: 35px;
//           overflow-x: auto;
//           padding: 20px 0;
//           scroll-behavior: smooth;
//           flex: 1;
//         }
//         .carousel::-webkit-scrollbar { display: none; }

//         .card {
//           flex-shrink: 0;
//           width: 260px;
//           height: 370px;
//           border-radius: 22px;
//           overflow: hidden;
//           position: relative;
//           transition: transform 0.5s ease;
//           cursor: pointer;
//         }

//         .card img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           transition: transform 0.7s ease;
//         }
//         .card:hover img { transform: scale(1.08); }

//         .overlay {
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(to top, rgba(0,0,0,0.8), transparent 60%);
//           display: flex;
//           flex-direction: column;
//           justify-content: flex-end;
//           padding: 22px;
//         }

//         .route {
//           font-size: 18px;
//           font-weight: 800;
//         }

//         .country {
//           font-size: 13px;
//           opacity: 0.8;
//           margin-top: 3px;
//         }

//         .price-tag {
//           margin-top: 10px;
//           background: rgba(255,255,255,0.25);
//           backdrop-filter: blur(6px);
//           width: fit-content;
//           padding: 6px 16px;
//           border-radius: 50px;
//           font-size: 14px;
//           font-weight: 700;
//         }

//         .cta {
//           margin-top: 14px;
//           background: #ffcc00;
//           color: #000;
//           font-weight: 700;
//           border-radius: 20px;
//           padding: 6px 14px;
//           width: fit-content;
//           font-size: 13px;
//         }

//         .arrow-btn {
//           background: rgba(255,255,255,0.25);
//           border: none;
//           color: white;
//           font-size: 30px;
//           cursor: pointer;
//           padding: 10px;
//           border-radius: 50%;
//           margin: 0 10px;
//         }
//       `}</style>

//       <div className="section-header">
//         <h2>Popular International Routes</h2>
//         <p>Top searched routes with best starting fares</p>
//       </div>

//       <div className="carousel-wrapper">
//         <button className="arrow-btn" onClick={() => scrollToIndex(Math.max(centerIndex - 1, 0))}>‹</button>

//         <div className="carousel" ref={sliderRef}>
//           {routes.map((route, index) => {
//             const scale = index === centerIndex ? 1.25 : 1;
//             return (
//               <div
//                 key={route.id}
//                 className="card"
//                 style={{ transform: `scale(${scale})` }}
//                 onClick={goToSearch}
//               >
//                 <img src={route.img} alt={route.to} />
//                 <div className="overlay">
//                   <div className="route">{route.from} → {route.to}</div>
//                   <div className="country">{route.country}</div>
//                   <div className="price-tag">From {route.price}</div>
//                   <div className="cta">Book Now</div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         <button className="arrow-btn" onClick={() => scrollToIndex(Math.min(centerIndex + 1, routes.length - 1))}>›</button>
//       </div>
//     </section>
//   );
// };

// export default Destinations;


// import React, { useRef, useState, useEffect } from "react";

// const Destinations = () => {
//   const sliderRef = useRef(null);
//   const [centerIndex, setCenterIndex] = useState(0);

//   const routes = [
//     { id: 1, from: "Mumbai", to: "Paris", country: "France", price: "₹65,000", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34" },
//     { id: 2, from: "Delhi", to: "Dubai", country: "UAE", price: "₹48,000", img: "https://images.unsplash.com/photo-1526495124232-a04e1849168c" },
//     { id: 3, from: "Bangalore", to: "Bali", country: "Indonesia", price: "₹42,000", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4" },
//     { id: 4, from: "Mumbai", to: "London", country: "UK", price: "₹72,000", img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e" },
//     { id: 5, from: "Delhi", to: "Rome", country: "Italy", price: "₹58,000", img: "https://images.unsplash.com/photo-1506806732259-39c2d0268443" },
//     { id: 6, from: "Mumbai", to: "New York", country: "USA", price: "₹75,000", img: "https://images.unsplash.com/photo-1549924231-f129b911e442" },
//     { id: 7, from: "Chennai", to: "Singapore", country: "Singapore", price: "₹40,000", img: "https://images.unsplash.com/photo-1508964942454-1a56651d54ac" },
//     { id: 8, from: "Delhi", to: "Tokyo", country: "Japan", price: "₹68,000", img: "https://images.unsplash.com/photo-1549693578-d683be217e58" },
//   ];

//   const handleScroll = () => {
//     const slider = sliderRef.current;
//     const center = slider.scrollLeft + slider.offsetWidth / 2;
//     let closest = 0, min = Infinity;

//     Array.from(slider.children).forEach((c, i) => {
//       const dist = Math.abs(center - (c.offsetLeft + c.offsetWidth / 2));
//       if (dist < min) { min = dist; closest = i; }
//     });
//     setCenterIndex(closest);
//   };

//   useEffect(() => {
//     const slider = sliderRef.current;
//     handleScroll();
//     slider.addEventListener("scroll", handleScroll);
//     return () => slider.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <section className="dest-ultra">
//       <style>{`
//         .dest-ultra {
//           padding: 110px 6%;
//           background:
//             radial-gradient(circle at top, #1a1a40, #000),
//             url("https://images.unsplash.com/photo-1436491865332-7a61a109c0f3");
//           background-blend-mode: overlay;
//           color: white;
//         }

//         .title {
//           text-align: center;
//           margin-bottom: 70px;
//         }

//         .title h2 {
//           font-size: 48px;
//           font-weight: 900;
//           background: linear-gradient(90deg,#ffcc00,#ff6a00,#ffcc00);
//           -webkit-background-clip: text;
//           color: transparent;
//         }

//         .title p {
//           opacity: .9;
//           letter-spacing: .5px;
//           margin-top: 10px;
//         }

//         .carousel {
//           display: flex;
//           gap: 45px;
//           overflow-x: auto;
//           padding: 40px 0;
//           perspective: 1400px;
//         }

//         .carousel::-webkit-scrollbar { display: none; }

//         .card {
//           width: 280px;
//           height: 420px;
//           flex-shrink: 0;
//           border-radius: 26px;
//           position: relative;
//           overflow: hidden;
//           transform-style: preserve-3d;
//           transition: all .6s cubic-bezier(.22,.61,.36,1);
//           background: rgba(255,255,255,.08);
//           backdrop-filter: blur(14px);
//           border: 1px solid rgba(255,255,255,.2);
//         }

//         .card.active {
//           transform: scale(1.35) rotateY(0deg);
//           box-shadow:
//             0 30px 80px rgba(255,204,0,.35),
//             0 0 60px rgba(255,140,0,.45);
//           z-index: 5;
//         }

//         .card:not(.active) {
//           transform: scale(.85) rotateY(-12deg);
//           opacity: .6;
//         }

//         .card img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           filter: brightness(.85);
//           transition: transform 1s ease;
//         }

//         .card:hover img {
//           transform: scale(1.15);
//         }

//         .overlay {
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(to top, rgba(0,0,0,.9), transparent 55%);
//           padding: 26px;
//           display: flex;
//           flex-direction: column;
//           justify-content: flex-end;
//         }

//         .route {
//           font-size: 20px;
//           font-weight: 900;
//           text-shadow: 0 3px 12px black;
//         }

//         .country {
//           opacity: .85;
//           font-size: 14px;
//           margin-top: 4px;
//         }

//         .price {
//           margin-top: 12px;
//           font-weight: 800;
//           background: linear-gradient(90deg,#ffcc00,#ff9f00);
//           color: black;
//           padding: 6px 18px;
//           border-radius: 40px;
//           width: fit-content;
//           font-size: 14px;
//         }

//         .btn {
//           margin-top: 16px;
//           background: linear-gradient(135deg,#ffcc00,#ff6a00);
//           color: black;
//           font-weight: 900;
//           padding: 10px 22px;
//           border-radius: 30px;
//           width: fit-content;
//           box-shadow: 0 10px 30px rgba(255,140,0,.5);
//         }

//         @media(max-width:768px){
//           .card.active { transform: scale(1.05); }
//           .card:not(.active) { opacity: 1; transform: scale(.95); }
//         }
//       `}</style>

//       <div className="title">
//         <h2>Popular International Routes</h2>
//         <p>Luxury journeys · Best fares · Premium experience</p>
//       </div>

//       <div className="carousel" ref={sliderRef}>
//         {routes.map((r, i) => (
//           <div key={r.id} className={`card ${i === centerIndex ? "active" : ""}`}>
//             <img src={r.img} alt={r.to} />
//             <div className="overlay">
//               <div className="route">{r.from} → {r.to}</div>
//               <div className="country">{r.country}</div>
//               <div className="price">From {r.price}</div>
//               <div className="btn">Book Now ✈️</div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Destinations;





// import React, { useEffect, useRef, useState } from "react";

// const routes = [
//   { from: "Mumbai", to: "Paris", country: "France", price: "₹65,000", duration: "9h 45m", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34" },
//   { from: "Delhi", to: "Dubai", country: "UAE", price: "₹48,000", duration: "3h 30m", img: "https://images.unsplash.com/photo-1526495124232-a04e1849168c" },
//   { from: "Bangalore", to: "Bali", country: "Indonesia", price: "₹42,000", duration: "8h 10m", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4" },
//   { from: "Mumbai", to: "London", country: "UK", price: "₹72,000", duration: "9h 20m", img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e" },
//   { from: "Delhi", to: "Rome", country: "Italy", price: "₹58,000", duration: "8h 50m", img: "https://images.unsplash.com/photo-1506806732259-39c2d0268443" },
//   { from: "Mumbai", to: "New York", country: "USA", price: "₹75,000", duration: "15h 40m", img: "https://images.unsplash.com/photo-1549924231-f129b911e442" },
//   { from: "Chennai", to: "Singapore", country: "Singapore", price: "₹40,000", duration: "4h 30m", img: "https://images.unsplash.com/photo-1508964942454-1a56651d54ac" },
//   { from: "Delhi", to: "Tokyo", country: "Japan", price: "₹68,000", duration: "7h 10m", img: "https://images.unsplash.com/photo-1549693578-d683be217e58" },
// ];

// const Destinations = () => {
//   const sliderRef = useRef(null);
//   const autoRef = useRef(null);

//   const scroll = (dir) => {
//     sliderRef.current.scrollBy({
//       left: dir === "left" ? -380 : 380,
//       behavior: "smooth",
//     });
//   };

//   // Auto scroll
//   useEffect(() => {
//     autoRef.current = setInterval(() => {
//       scroll("right");
//     }, 5000);

//     return () => clearInterval(autoRef.current);
//   }, []);

//   return (
//     <section className="dest">
      // <style>{`
      //   .dest {
      //     padding: 10px 5%;
      //     background: radial-gradient(circle at top, #020617, #000);
      //     color: white;
      //   }

      //   .dest h2 {
      //     text-align: center;
      //     font-size: 46px;
      //     font-weight: 900;
      //     margin-bottom: 10px;
      //   }

      //   .dest p {
      //     text-align: center;
      //     opacity: .85;
      //     margin-bottom: 40px;
      //   }

      //   .carousel-wrap {
      //     position: relative;
      //   }

      //   .carousel {
      //     display: flex;
      //     gap: 30px;
      //     overflow-x: auto;
      //     padding: 30px 0;
      //     scroll-snap-type: x mandatory;
      //     -webkit-overflow-scrolling: touch;
      //   }

      //   .carousel::-webkit-scrollbar {
      //     display: none;
      //   }

      //   .arrow {
      //     position: absolute;
      //     top: 50%;
      //     transform: translateY(-50%);
      //     z-index: 10;
      //     width: 52px;
      //     height: 52px;
      //     border-radius: 50%;
      //     background: rgba(255,255,255,.15);
      //     border: none;
      //     color: white;
      //     font-size: 26px;
      //     cursor: pointer;
      //     backdrop-filter: blur(10px);
      //   }

      //   .arrow.left { left: -10px; }
      //   .arrow.right { right: -10px; }

      //   .card {
      //     flex: 0 0 340px;
      //     height: 460px;
      //     border-radius: 24px;
      //     overflow: hidden;
      //     position: relative;
      //     scroll-snap-align: center;
      //     background: black;
      //     transition: transform .4s ease, box-shadow .4s ease;
      //   }

      //   .card:hover {
      //     transform: translateY(-12px) scale(1.04);
      //     box-shadow: 0 30px 80px rgba(0,0,0,.8);
      //   }

      //   .card img {
      //     width: 100%;
      //     height: 100%;
      //     object-fit: cover;
      //     transition: transform .8s ease;
      //   }

      //   .card:hover img {
      //     transform: scale(1.15);
      //   }

      //   .overlay {
      //     position: absolute;
      //     inset: 0;
      //     background: linear-gradient(to top, rgba(0,0,0,.85), transparent 60%);
      //   }

      //   .info {
      //     position: absolute;
      //     bottom: 20px;
      //     left: 20px;
      //     right: 20px;
      //   }

      //   .route {
      //     font-size: 22px;
      //     font-weight: 900;
      //   }

      //   .country {
      //     font-size: 14px;
      //     opacity: .85;
      //     margin: 4px 0;
      //   }

      //   .meta {
      //     font-size: 13px;
      //     opacity: .8;
      //   }

      //   .price {
      //     display: inline-block;
      //     margin-top: 12px;
      //     background: #facc15;
      //     color: black;
      //     padding: 6px 18px;
      //     border-radius: 999px;
      //     font-weight: 800;
      //   }

      //   .btn {
      //     margin-top: 14px;
      //     width: 100%;
      //     padding: 12px;
      //     border-radius: 999px;
      //     border: none;
      //     background: #2563eb;
      //     color: white;
      //     font-weight: 700;
      //     cursor: pointer;
      //   }

      //   @media (max-width: 768px) {
      //     .card { flex: 0 0 88%; }
      //     .arrow { display: none; }
      //   }
      //     .heading{
      //     background: #facc15;
      //     }
      // `}
      // </style>

//       <h2 className="heading">Popular International Routes</h2>
//       <p>Recently searched · Best fares · Trusted airlines</p>

//       <div
//         className="carousel-wrap"
//         onMouseEnter={() => clearInterval(autoRef.current)}
//         onMouseLeave={() =>
//           (autoRef.current = setInterval(() => scroll("right"), 5000))
//         }
//       >
//         <button className="arrow left" onClick={() => scroll("left")}>‹</button>

//         <div className="carousel" ref={sliderRef}>
//           {routes.map((r, i) => (
//             <div key={i} className="card">
//               <img src={r.img} alt={r.to} />
//               <div className="overlay" />
//               <div className="info">
//                 <div className="route">{r.from} → {r.to}</div>
//                 <div className="country">{r.country}</div>
//                 <div className="meta">Non-stop · {r.duration}</div>
//                 <div className="price">From {r.price}</div>
//                 <button className="btn">Book Now ✈️</button>
//               </div>
//             </div>
//           ))}
//         </div>

//         <button className="arrow right" onClick={() => scroll("right")}>›</button>
//       </div>
//     </section>
//   );
// };

// export default Destinations;















import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const routes = [
  { from: "Mumbai", to: "Paris", country: "France", price: "₹65,000", duration: "9h 45m", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34" },
  { from: "Delhi", to: "Dubai", country: "UAE", price: "₹48,000", duration: "3h 30m", img: "https://images.unsplash.com/photo-1526495124232-a04e1849168c" },
  { from: "Bangalore", to: "Bali", country: "Indonesia", price: "₹42,000", duration: "8h 10m", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4" },
  { from: "Mumbai", to: "London", country: "UK", price: "₹72,000", duration: "9h 20m", img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e" },
  { from: "Delhi", to: "Rome", country: "Italy", price: "₹58,000", duration: "8h 50m", img: "https://images.unsplash.com/photo-1506806732259-39c2d0268443" },
  { from: "Mumbai", to: "New York", country: "USA", price: "₹75,000", duration: "15h 40m", img: "https://images.unsplash.com/photo-1549924231-f129b911e442" },
  { from: "Chennai", to: "Singapore", country: "Singapore", price: "₹40,000", duration: "4h 30m", img: "https://images.unsplash.com/photo-1508964942454-1a56651d54ac" },
  { from: "Delhi", to: "Tokyo", country: "Japan", price: "₹68,000", duration: "7h 10m", img: "https://images.unsplash.com/photo-1549693578-d683be217e58" },
];

const Destinations = () => {
  const sliderRef = useRef(null);
  const autoRef = useRef(null);
  const navigate = useNavigate(); // Initialize navigate

  const scroll = (dir) => {
    sliderRef.current.scrollBy({
      left: dir === "left" ? -380 : 380,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    autoRef.current = setInterval(() => scroll("right"), 5000);
    return () => clearInterval(autoRef.current);
  }, []);

  return (
    <section className="dest">
     <style>{`
        .dest {
          padding: 10px 5%;
          background: radial-gradient(circle at top, #020617, #000);
          color: white;
        }

        .dest h2 {
          text-align: center;
          font-size: 46px;
          font-weight: 900;
          margin-bottom: 10px;
        }

        .dest p {
          text-align: center;
          opacity: .85;
          margin-bottom: 40px;
        }

        .carousel-wrap {
          position: relative;
        }

        .carousel {
          display: flex;
          gap: 30px;
          overflow-x: auto;
          padding: 30px 0;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
        }

        .carousel::-webkit-scrollbar {
          display: none;
        }

        .arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: rgba(255,255,255,.15);
          border: none;
          color: white;
          font-size: 26px;
          cursor: pointer;
          backdrop-filter: blur(10px);
        }

        .arrow.left { left: -10px; }
        .arrow.right { right: -10px; }

        .card {
          flex: 0 0 340px;
          height: 460px;
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          scroll-snap-align: center;
          background: black;
          transition: transform .4s ease, box-shadow .4s ease;
        }

        .card:hover {
          transform: translateY(-12px) scale(1.04);
          box-shadow: 0 30px 80px rgba(0,0,0,.8);
        }

        .card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .8s ease;
        }

        .card:hover img {
          transform: scale(1.15);
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,.85), transparent 60%);
        }

        .info {
          position: absolute;
          bottom: 20px;
          left: 20px;
          right: 20px;
        }

        .route {
          font-size: 22px;
          font-weight: 900;
        }

        .country {
          font-size: 14px;
          opacity: .85;
          margin: 4px 0;
        }

        .meta {
          font-size: 13px;
          opacity: .8;
        }

        .price {
          display: inline-block;
          margin-top: 12px;
          background: #facc15;
          color: black;
          padding: 6px 18px;
          border-radius: 999px;
          font-weight: 800;
        }

        .btn {
          margin-top: 14px;
          width: 100%;
          padding: 12px;
          border-radius: 999px;
          border: none;
          background: #2563eb;
          color: white;
          font-weight: 700;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .card { flex: 0 0 88%; }
          .arrow { display: none; }
        }
          .heading{
          background: #facc15;
          }
      `}
      </style>


      <h2 className="heading">Popular International Routes</h2>
      <p>Recently searched · Best fares · Trusted airlines</p>

      <div
        className="carousel-wrap"
        onMouseEnter={() => clearInterval(autoRef.current)}
        onMouseLeave={() =>
          (autoRef.current = setInterval(() => scroll("right"), 5000))
        }
      >
        <button className="arrow left" onClick={() => scroll("left")}>‹</button>

        <div className="carousel" ref={sliderRef}>
          {routes.map((r, i) => (
            <div key={i} className="card">
              <img src={r.img} alt={r.to} />
              <div className="overlay" />
              <div className="info">
                <div className="route">{r.from} → {r.to}</div>
                <div className="country">{r.country}</div>
                <div className="meta">Non-stop · {r.duration}</div>
                <div className="price">From {r.price}</div>
                
                {/* Updated Book Now button */}
                <button
                  className="btn"
                  onClick={() =>
                    navigate("/destinationdetails", { state: r })
                  }
                >
                  Book Now ✈️
                </button>
              </div>
            </div>
          ))}
        </div>

        <button className="arrow right" onClick={() => scroll("right")}>›</button>
      </div>
    </section>
  );
};

export default Destinations;
