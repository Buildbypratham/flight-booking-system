// import React from 'react';
// import { Link } from 'react-router-dom';

// const Navbar = () => {
//   return (
//     <nav style={styles.nav}>
//       <Link to="/" style={styles.logo}>Sky<span>Booker</span></Link>
//       <div style={styles.links}>
//         <Link to="/" style={styles.link}>Flights</Link>
//         <Link to="/admin" style={styles.link}>Manage</Link>
//         <Link to="/login" style={styles.loginBtn}>Sign In</Link>
//       </div>
//     </nav>
//   );
// };

// const styles = {
//   nav: {
//     display: 'flex', justifyContent: 'space-between', alignItems: 'center',
//     padding: '20px 8%', background: 'rgba(255,255,255,0.8)',
//     backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 1000,
//     borderBottom: '1px solid rgba(0,0,0,0.05)'
//   },
//   logo: { fontSize: '24px', fontWeight: '800', color: '#1a73e8', textDecoration: 'none' },
//   links: { display: 'flex', gap: '30px', alignItems: 'center' },
//   link: { textDecoration: 'none', color: '#5f6368', fontWeight: '600', fontSize: '14px' },
//   loginBtn: {
//     textDecoration: 'none', background: '#1a73e8', color: 'white',
//     padding: '10px 25px', borderRadius: '12px', fontWeight: '700', fontSize: '14px'
//   }
// };

// export default Navbar;
















// import React, { useState, useEffect, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const Navbar = ({ isLoggedIn = false }) => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [search, setSearch] = useState("");
//   const navRef = useRef(null);
//   const navigate = useNavigate();

//   const menuItems = [
//     {
//       label: "Flights",
//       sub: [
//         { label: "Search Flights", to: "/flightssearch" },
//         { label: "Multi-City Flights", to: "/multi-city" },
//         { label: "Offers & Promotions", to: "/offers" },
//       ],
//     },

//     { label: "Manage Booking", to: "/managebooking" },
//     {
//       label: "Support",
//       sub: [
//         { label: "Contact Us", to: "/contact" },
//         { label: "FAQ", to: "/faq" },
//         { label: "Terms & Conditions", to: "/terms" },
//       ],
//     },
//   ];

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const handleSearch = (e) => {
//     if (e.key === "Enter" && search.trim()) {
//       navigate(`/results?query=${search}`);
//       setSearch("");
//       setMobileOpen(false);
//     }
//   };

//   return (
//     <nav
//       ref={navRef}
//       style={{
//         ...styles.nav,
//         boxShadow: scrolled ? "0 4px 12px rgba(0,0,0,0.1)" : "none",
//       }}
//     >
//       {/* LEFT */}
//       <Link to="/" style={styles.logo}>
//         Sky<span style={styles.logoAccent}>Booker</span>
//       </Link>

//       {/* CENTER (DESKTOP MENU) */}
//       <div style={styles.centerMenu}>
//         {menuItems.map((item, idx) => (
//           <div key={idx} style={styles.menuItem}>
//             <span
//               style={styles.menuLink}
//               onClick={() =>
//                 setOpenDropdown(openDropdown === idx ? null : idx)
//               }
//             >
//               {item.label}
//               {item.sub && (
//                 <span
//                   style={{
//                     ...styles.arrow,
//                     transform:
//                       openDropdown === idx ? "rotate(180deg)" : "rotate(0)",
//                   }}
//                 >
//                   ▾
//                 </span>
//               )}
//             </span>


//             {item.sub && (
//               <div
//                 style={{
//                   ...styles.dropdown,
//                   opacity: openDropdown === idx ? 1 : 0,
//                   pointerEvents:
//                     openDropdown === idx ? "auto" : "none",
//                 }}
//               >
//                 {item.sub.map((s, i) => (
//                   <Link key={i} to={s.to} style={styles.dropdownLink}>
//                     {s.label}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* RIGHT (SEARCH + CTA) */}
//       <div style={styles.right}>
//         <div style={styles.searchBox}>
//           <input
//             style={styles.searchInput}
//             placeholder="Search flights..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             onKeyDown={handleSearch}
//           />
//         </div>

//         {!isLoggedIn && (
//           <Link to="/login" style={styles.signInBtn}>
//             Sign In
//           </Link>
//         )}

//         <Link to="/book" style={styles.ctaBtn}>
//           Book Now
//         </Link>

//         {/* MOBILE HAMBURGER */}
//         <div
//           style={styles.hamburger}
//           onClick={() => setMobileOpen(!mobileOpen)}
//         >
//           ☰
//         </div>
//       </div>

//       {/* MOBILE MENU */}
//       {mobileOpen && (
//         <div style={styles.mobileMenu}>
//           {menuItems.map((item, i) => (
//             <div key={i} style={styles.mobileItem}>
//               <span>{item.label}</span>
//               {item.sub &&
//                 item.sub.map((s, j) => (
//                   <Link
//                     key={j}
//                     to={s.to}
//                     style={styles.mobileSub}
//                     onClick={() => setMobileOpen(false)}
//                   >
//                     {s.label}
//                   </Link>
//                 ))}
//             </div>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

// const styles = {
//   nav: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "14px 6%",
//     background: "#fff",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//     fontFamily: "Poppins, sans-serif",
//   },

//   logo: {
//     fontSize: "26px",
//     fontWeight: 700,
//     textDecoration: "none",
//     color: "#1a73e8",
//   },
//   logoAccent: { color: "#ff9800" },

//   centerMenu: {
//     display: "flex",
//     gap: "30px",
//     alignItems: "center",
//   },

//   menuItem: { position: "relative" },

//   menuLink: {
//     cursor: "pointer",
//     fontSize: "15px",
//     fontWeight: 500,
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//   },

//   arrow: {
//     transition: "transform 0.25s ease",
//   },

//   dropdown: {
//     position: "absolute",
//     top: "36px",
//     background: "#fff",
//     minWidth: "220px",
//     borderRadius: "10px",
//     boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
//     overflow: "hidden",
//   },

//   dropdownLink: {
//     padding: "12px 16px",
//     display: "block",
//     textDecoration: "none",
//     color: "#333",
//     fontSize: "14px",
//   },

//   right: {
//     display: "flex",
//     alignItems: "center",
//     gap: "12px",
//   },

//   searchBox: {
//     border: "1px solid #ddd",
//     borderRadius: "8px",
//     padding: "6px 12px",
//     width: "180px",
//   },

//   searchInput: {
//     border: "none",
//     outline: "none",
//     width: "100%",
//   },

//   signInBtn: {
//     textDecoration: "none",
//     fontWeight: 600,
//     color: "#1a73e8",
//   },

//   ctaBtn: {
//     background: "#ff9800",
//     color: "#fff",
//     padding: "8px 20px",
//     borderRadius: "8px",
//     textDecoration: "none",
//     fontWeight: 600,
//   },

//   hamburger: {
//     display: "none",
//     fontSize: "26px",
//     cursor: "pointer",
//   },

//   mobileMenu: {
//     position: "absolute",
//     top: "70px",
//     right: "6%",
//     background: "#fff",
//     width: "240px",
//     padding: "16px",
//     borderRadius: "14px",
//     boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
//   },

//   mobileItem: {
//     fontWeight: 600,
//     marginBottom: "12px",
//   },

//   mobileSub: {
//     display: "block",
//     fontWeight: 400,
//     fontSize: "14px",
//     paddingLeft: "10px",
//     marginTop: "6px",
//     textDecoration: "none",
//     color: "#333",
//   },
// };

// export default Navbar;




// import React, { useState, useEffect, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const Navbar = ({ isLoggedIn = false }) => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [search, setSearch] = useState("");
//   const navRef = useRef(null);
//   const navigate = useNavigate();

//   const menuItems = [
//     {
//       label: "Flights",
//       sub: [
//         { label: "Search Flights", to: "/flightssearch" },
//         { label: "Multi-City Flights", to: "/Multicityflight" },
//         { label: "Offers & Promotions", to: "/offers" },
//       ],
//     },
//     { label: "Manage Booking", to: "/managebooking" },
//     {
//       label: "Support",
//       sub: [
//         { label: "Contact Us", to: "/contact" },
//         { label: "FAQ", to: "/faq" },
//         { label: "Terms & Conditions", to: "/terms" },
//         { label:"About Us", to:"/Aboutus"}
//       ],
//     },
//   ];

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const handleSearch = (e) => {
//     if (e.key === "Enter" && search.trim()) {
//       navigate(`/results?query=${search}`);
//       setSearch("");
//       setMobileOpen(false);
//     }
//   };

//   return (
//     <nav
//       ref={navRef}
//       style={{
//         ...styles.nav,
//         boxShadow: scrolled ? "0 4px 12px rgba(0,0,0,0.1)" : "none",
//       }}
//     >
//       {/* LEFT */}
//       <Link to="/" style={styles.logo}>
//         Sky<span style={styles.logoAccent}>Booker</span>
//       </Link>

//       {/* CENTER (DESKTOP MENU) */}
//       <div style={styles.centerMenu}>
//         {menuItems.map((item, idx) => (
//           <div key={idx} style={styles.menuItem}>
//             {item.to ? (
//               <Link to={item.to} style={styles.menuLink}>
//                 {item.label}
//               </Link>
//             ) : (
//               <span
//                 style={styles.menuLink}
//                 onClick={() =>
//                   setOpenDropdown(openDropdown === idx ? null : idx)
//                 }
//               >
//                 {item.label}
//                 {item.sub && (
//                   <span
//                     style={{
//                       ...styles.arrow,
//                       transform:
//                         openDropdown === idx ? "rotate(180deg)" : "rotate(0)",
//                     }}
//                   >
//                     ▾
//                   </span>
//                 )}
//               </span>
//             )}

//             {item.sub && (
//               <div
//                 style={{
//                   ...styles.dropdown,
//                   opacity: openDropdown === idx ? 1 : 0,
//                   pointerEvents:
//                     openDropdown === idx ? "auto" : "none",
//                 }}
//               >
//                 {item.sub.map((s, i) => (
//                   <Link key={i} to={s.to} style={styles.dropdownLink}>
//                     {s.label}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* RIGHT (SEARCH + CTA) */}
//       <div style={styles.right}>
//         <div style={styles.searchBox}>
//           <input
//             style={styles.searchInput}
//             placeholder="Search flights..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             onKeyDown={handleSearch}
//           />
//         </div>

//         {!isLoggedIn && (
//           <Link to="/login" style={styles.signInBtn}>
//             Sign In
//           </Link>
//         )}

//         <Link to="/book" style={styles.ctaBtn}>
//           Book Now
//         </Link>

//         {/* MOBILE HAMBURGER */}
//         <div
//           style={styles.hamburger}
//           onClick={() => setMobileOpen(!mobileOpen)}
//         >
//           ☰
//         </div>
//       </div>

//       {/* MOBILE MENU */}
//       {mobileOpen && (
//         <div style={styles.mobileMenu}>
//           {menuItems.map((item, i) => (
//             <div key={i} style={styles.mobileItem}>
//               {item.to ? (
//                 <Link
//                   to={item.to}
//                   style={styles.mobileSub}
//                   onClick={() => setMobileOpen(false)}
//                 >
//                   {item.label}
//                 </Link>
//               ) : (
//                 <span>{item.label}</span>
//               )}

//               {item.sub &&
//                 item.sub.map((s, j) => (
//                   <Link
//                     key={j}
//                     to={s.to}
//                     style={styles.mobileSub}
//                     onClick={() => setMobileOpen(false)}
//                   >
//                     {s.label}
//                   </Link>
//                 ))}
//             </div>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

// const styles = {
//   nav: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "14px 6%",
//     background: "#fff",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//     fontFamily: "Poppins, sans-serif",
//   },

//   logo: {
//     fontSize: "26px",
//     fontWeight: 700,
//     textDecoration: "none",
//     color: "#1a73e8",
//   },
//   logoAccent: { color: "#ff9800" },

//   centerMenu: {
//     display: "flex",
//     gap: "30px",
//     alignItems: "center",
//   },

//   menuItem: { position: "relative" },

//   menuLink: {
//     cursor: "pointer",
//     fontSize: "15px",
//     fontWeight: 500,
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     textDecoration: "none",
//     color: "#333",
//   },

//   arrow: {
//     transition: "transform 0.25s ease",
//   },

//   dropdown: {
//     position: "absolute",
//     top: "36px",
//     background: "#fff",
//     minWidth: "220px",
//     borderRadius: "10px",
//     boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
//     overflow: "hidden",
//     zIndex: 1000,
//   },

//   dropdownLink: {
//     padding: "12px 16px",
//     display: "block",
//     textDecoration: "none",
//     color: "#333",
//     fontSize: "14px",
//   },

//   right: {
//     display: "flex",
//     alignItems: "center",
//     gap: "12px",
//   },

//   searchBox: {
//     border: "1px solid #ddd",
//     borderRadius: "8px",
//     padding: "6px 12px",
//     width: "180px",
//   },

//   searchInput: {
//     border: "none",
//     outline: "none",
//     width: "100%",
//   },

//   signInBtn: {
//     textDecoration: "none",
//     fontWeight: 600,
//     color: "#1a73e8",
//   },

//   ctaBtn: {
//     background: "#ff9800",
//     color: "#fff",
//     padding: "8px 20px",
//     borderRadius: "8px",
//     textDecoration: "none",
//     fontWeight: 600,
//   },

//   hamburger: {
//     display: "none",
//     fontSize: "26px",
//     cursor: "pointer",
//   },

//   mobileMenu: {
//     position: "absolute",
//     top: "70px",
//     right: "6%",
//     background: "#fff",
//     width: "240px",
//     padding: "16px",
//     borderRadius: "14px",
//     boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
//     zIndex: 1000,
//   },

//   mobileItem: {
//     fontWeight: 600,
//     marginBottom: "12px",
//   },

//   mobileSub: {
//     display: "block",
//     fontWeight: 400,
//     fontSize: "14px",
//     paddingLeft: "10px",
//     marginTop: "6px",
//     textDecoration: "none",
//     color: "#333",
//   },

//   // Responsive
//   "@media(max-width: 768px)": {
//     centerMenu: {
//       display: "none",
//     },
//     hamburger: {
//       display: "block",
//     },
//   },
// };

// export default Navbar;





// import React, { useState, useEffect, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const Navbar = ({ isLoggedIn = false }) => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [search, setSearch] = useState("");
//   const navRef = useRef(null);
//   const navigate = useNavigate();

//   const menuItems = [
//     {
//       label: "Flights",
//       sub: [
//         { label: "Search Flights", to: "/flightssearch" },
//         { label: "Multi-City Flights", to: "/Multicityflight" },
//         { label: "Offers & Promotions", to: "/offers" },
//       ],
//     },
//     { label: "Manage Booking", to: "/managebooking" },
//     {
//       label: "Support",
//       sub: [
//         { label: "Contact Us", to: "/contact" },
//         { label: "FAQ", to: "/faq" },
//         { label: "Terms & Conditions", to: "/terms" },
//         { label: "About Us", to: "/Aboutus" },
//       ],
//     },
//   ];

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const handleSearch = (e) => {
//     if (e.key === "Enter" && search.trim()) {
//       navigate(`/results?query=${search}`);
//       setSearch("");
//       setMobileOpen(false);
//     }
//   };

//   return (
//     <nav
//       ref={navRef}
//       style={{
//         ...styles.nav,
//         boxShadow: scrolled ? "0 4px 14px rgba(0,0,0,0.12)" : "none",
//       }}
//     >
//       {/* LOGO */}
//       <Link to="/" style={styles.logo}>
//         Sky<span style={styles.logoAccent}>Booker</span>
//       </Link>

//       {/* CENTER MENU */}
//       <div style={styles.centerMenu}>
//         {menuItems.map((item, idx) => (
//           <div key={idx} style={styles.menuItem}>
//             {item.to ? (
//               <Link to={item.to} style={styles.menuLink}>
//                 {item.label}
//               </Link>
//             ) : (
//               <span
//                 style={styles.menuLink}
//                 onClick={() =>
//                   setOpenDropdown(openDropdown === idx ? null : idx)
//                 }
//               >
//                 {item.label}
//                 {item.sub && (
//                   <span
//                     style={{
//                       ...styles.arrow,
//                       transform:
//                         openDropdown === idx ? "rotate(180deg)" : "rotate(0)",
//                     }}
//                   >
//                     ▾
//                   </span>
//                 )}
//               </span>
//             )}

//             {item.sub && (
//               <div
//                 style={{
//                   ...styles.dropdown,
//                   opacity: openDropdown === idx ? 1 : 0,
//                   pointerEvents: openDropdown === idx ? "auto" : "none",
//                 }}
//               >
//                 {item.sub.map((s, i) => (
//                   <Link key={i} to={s.to} style={styles.dropdownLink}>
//                     {s.label}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* RIGHT SIDE */}
//       <div style={styles.right}>
//         <div style={styles.searchBox}>
//           <input
//             style={styles.searchInput}
//             placeholder="Search flights..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             onKeyDown={handleSearch}
//           />
//         </div>

//         {/* 🔔 PRICE ALERTS */}
//         <Link to="/pricealerts" style={styles.utilityLink}>
//           🔔 Price Alerts
//         </Link>

//         {/* 🧳 MY TRIPS */}
//         <Link to="/mybookings" style={styles.utilityLink}>
//           🧳 My Trips
//         </Link>

//         {!isLoggedIn && (
//           <Link to="/login" style={styles.signInBtn}>
//             Sign In
//           </Link>
//         )}

//         {/* MOBILE */}
//         <div
//           style={styles.hamburger}
//           onClick={() => setMobileOpen(!mobileOpen)}
//         >
//           ☰
//         </div>
//       </div>

//       {/* MOBILE MENU */}
//       {mobileOpen && (
//         <div style={styles.mobileMenu}>
//           {menuItems.map((item, i) => (
//             <div key={i} style={styles.mobileItem}>
//               {item.to ? (
//                 <Link
//                   to={item.to}
//                   style={styles.mobileSub}
//                   onClick={() => setMobileOpen(false)}
//                 >
//                   {item.label}
//                 </Link>
//               ) : (
//                 <span>{item.label}</span>
//               )}

//               {item.sub &&
//                 item.sub.map((s, j) => (
//                   <Link
//                     key={j}
//                     to={s.to}
//                     style={styles.mobileSub}
//                     onClick={() => setMobileOpen(false)}
//                   >
//                     {s.label}
//                   </Link>
//                 ))}
//             </div>
//           ))}

//           <hr />

//           <Link to="/pricealerts" style={styles.mobileSub}>🔔 Price Alerts</Link>
//           <Link to="/mybookings" style={styles.mobileSub}>🧳 My Trips</Link>
//           <Link to="/login" style={styles.mobileSub}>Sign In</Link>
//         </div>
//       )}
//     </nav>
//   );
// };

// const styles = {
//   nav: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "14px 6%",
//     background: "#fff",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//     fontFamily: "Poppins, sans-serif",
//   },

//   logo: {
//     fontSize: "26px",
//     fontWeight: 700,
//     textDecoration: "none",
//     color: "#1a73e8",
//   },
//   logoAccent: { color: "#ff9800" },

//   centerMenu: {
//     display: "flex",
//     gap: "30px",
//     alignItems: "center",
//   },

//   menuItem: { position: "relative" },

//   menuLink: {
//     cursor: "pointer",
//     fontSize: "15px",
//     fontWeight: 500,
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     textDecoration: "none",
//     color: "#333",
//   },

//   arrow: { transition: "transform 0.25s ease" },

//   dropdown: {
//     position: "absolute",
//     top: "36px",
//     background: "#fff",
//     minWidth: "220px",
//     borderRadius: "12px",
//     boxShadow: "0 12px 28px rgba(0,0,0,0.14)",
//     overflow: "hidden",
//   },

//   dropdownLink: {
//     padding: "12px 16px",
//     display: "block",
//     textDecoration: "none",
//     color: "#333",
//   },

//   right: {
//     display: "flex",
//     alignItems: "center",
//     gap: "14px",
//   },

//   searchBox: {
//     border: "1px solid #ddd",
//     borderRadius: "10px",
//     padding: "6px 12px",
//     width: "180px",
//   },

//   searchInput: {
//     border: "none",
//     outline: "none",
//     width: "100%",
//   },

//   utilityLink: {
//     textDecoration: "none",
//     fontWeight: 500,
//     fontSize: "14px",
//     color: "#444",
//     padding: "6px 10px",
//     borderRadius: "8px",
//     transition: "background 0.2s",
//   },

//   signInBtn: {
//     textDecoration: "none",
//     fontWeight: 600,
//     color: "#1a73e8",
//   },

//   hamburger: {
//     display: "none",
//     fontSize: "26px",
//     cursor: "pointer",
//   },

//   mobileMenu: {
//     position: "absolute",
//     top: "70px",
//     right: "6%",
//     background: "#fff",
//     width: "260px",
//     padding: "16px",
//     borderRadius: "14px",
//     boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
//   },

//   mobileItem: {
//     fontWeight: 600,
//     marginBottom: "12px",
//   },

//   mobileSub: {
//     display: "block",
//     fontWeight: 400,
//     fontSize: "14px",
//     marginTop: "8px",
//     textDecoration: "none",
//     color: "#333",
//   },
// };

// export default Navbar;











// import React, { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";

// const Navbar = ({ isLoggedIn = false }) => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);
//   const navRef = useRef(null);

//   const menuItems = [
//     {
//       label: "Flights",
//       sub: [
//         { label: "Search Flights", to: "/flightssearch" },
//         { label: "Multi-City Flights", to: "/Multicityflight" },
//         { label: "Offers & Promotions", to: "/offers" },
//       ],
//     },
//     { label: "Manage Booking", to: "/managebooking" },
//     {
//       label: "Support",
//       sub: [
//         { label: "Contact Us", to: "/contact" },
//         { label: "FAQ", to: "/faq" },
//         { label: "Terms & Conditions", to: "/terms" },
//         { label: "About Us", to: "/Aboutus" },
//       ],
//     },
//   ];

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => {
//     document.body.style.background = darkMode ? "#121212" : "#ffffff";
//     document.body.style.color = darkMode ? "#eaeaea" : "#000000";
//   }, [darkMode]);

//   const textColor = darkMode ? "#eaeaea" : "#333";
//   const cardBg = darkMode ? "#1e1e1e" : "#ffffff";

//   return (
//     <>
//       <nav
//         ref={navRef}
//         style={{
//           ...styles.nav,
//           background: cardBg,
//           boxShadow: scrolled ? "0 4px 14px rgba(0,0,0,0.12)" : "none",
//         }}
//       >
//         {/* LOGO */}
//         <Link to="/" style={{ ...styles.logo, color: darkMode ? "#90caf9" : "#1a73e8" }}>
//           Sky<span style={styles.logoAccent}>Booker</span>
//         </Link>

//         {/* CENTER MENU */}
//         <div style={styles.centerMenu}>
//           {menuItems.map((item, idx) => (
//             <div key={idx} style={styles.menuItem}>
//               {item.to ? (
//                 <Link style={{ ...styles.menuLink, color: textColor }} to={item.to}>
//                   {item.label}
//                 </Link>
//               ) : (
//                 <span
//                   style={{ ...styles.menuLink, color: textColor }}
//                   onClick={() =>
//                     setOpenDropdown(openDropdown === idx ? null : idx)
//                   }
//                 >
//                   {item.label} ▾
//                 </span>
//               )}

//               {item.sub && openDropdown === idx && (
//                 <div style={{ ...styles.dropdown, background: cardBg }}>
//                   {item.sub.map((s, i) => (
//                     <Link
//                       key={i}
//                       to={s.to}
//                       style={{ ...styles.dropdownLink, color: textColor }}
//                     >
//                       {s.label}
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* RIGHT ICONS */}
//         <div style={styles.rightIcons}>
//           <span
//             style={styles.iconBtn}
//             onClick={() => setDarkMode(!darkMode)}
//             title="Toggle Dark Mode"
//           >
//             {darkMode ? "🌙" : "☀️"}
//           </span>

//           <span
//             style={styles.iconBtn}
//             onClick={() => setDrawerOpen(true)}
//           >
//             ☰
//           </span>
//         </div>
//       </nav>

//       {/* RIGHT DRAWER */}
//       {drawerOpen && (
//         <>
//           <div style={styles.overlay} onClick={() => setDrawerOpen(false)} />

//           <div style={{ ...styles.drawer, background: cardBg }}>
//             <h3 style={{ marginBottom: 20 }}>Menu</h3>

//             <div style={styles.drawerItem} onClick={() => setDarkMode(!darkMode)}>
//               {darkMode ? "🌙 Dark Mode On" : "☀️ Dark Mode Off"}
//             </div>

//             <Link to="/pricealerts" style={styles.drawerItem}>
//               🔔 Price Alerts
//             </Link>

//             <Link to="/mybookings" style={styles.drawerItem}>
//               🧳 My Trips
//             </Link>

//             {!isLoggedIn && (
//               <Link to="/login" style={styles.drawerItem}>
//                 🔐 Sign In
//               </Link>
//             )}
//           </div>
//         </>
//       )}
//     </>
//   );
// };

// const styles = {
//   nav: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "14px 6%",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//   },

//   logo: {
//     fontSize: "26px",
//     fontWeight: 700,
//     textDecoration: "none",
//   },
//   logoAccent: { color: "#ff9800" },

//   centerMenu: { display: "flex", gap: "28px" },
//   menuItem: { position: "relative" },

//   menuLink: {
//     cursor: "pointer",
//     textDecoration: "none",
//     fontSize: "15px",
//     fontWeight: 500,
//   },

//   dropdown: {
//     position: "absolute",
//     top: "36px",
//     borderRadius: "12px",
//     boxShadow: "0 10px 24px rgba(0,0,0,0.15)",
//     overflow: "hidden",
//   },

//   dropdownLink: {
//     display: "block",
//     padding: "12px 16px",
//     textDecoration: "none",
//   },

//   rightIcons: {
//     display: "flex",
//     alignItems: "center",
//     gap: "18px",
//   },

//   iconBtn: {
//     fontSize: "22px",
//     cursor: "pointer",
//   },

//   overlay: {
//     position: "fixed",
//     inset: 0,
//     background: "rgba(0,0,0,0.45)",
//     zIndex: 999,
//   },

//   drawer: {
//     position: "fixed",
//     right: 0,
//     top: 0,
//     height: "100vh",
//     width: "280px",
//     padding: "24px",
//     zIndex: 1000,
//     boxShadow: "-6px 0 20px rgba(0,0,0,0.2)",
//   },

//   drawerItem: {
//     display: "block",
//     padding: "14px 0",
//     fontSize: "15px",
//     textDecoration: "none",
//     cursor: "pointer",
//   },
// };

// export default Navbar;













// import React, { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import { FaChevronDown, FaUser, FaBell, FaSuitcase } from "react-icons/fa";

// const Navbar = ({ isLoggedIn = false }) => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);
//   const navRef = useRef(null);

//   const menuItems = [
//     {
//       label: "Flights",
//       sub: [
//         { label: "Search Flights", to: "/flightssearch" },
//         { label: "Multi-City Flights", to: "/Multicityflight" },
//         { label: "Offers & Promotions", to: "/offers" },
//       ],
//     },
//     { label: "Manage Booking", to: "/managebooking" },
//     {
//       label: "Support",
//       sub: [
//         { label: "Contact Us", to: "/contact" },
//         { label: "FAQ", to: "/faq" },
//         { label: "Terms & Conditions", to: "/terms" },
//         { label: "About Us", to: "/Aboutus" },
//       ],
//     },
//   ];

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => {
//     document.body.style.background = darkMode ? "#121212" : "#ffffff";
//     document.body.style.color = darkMode ? "#eaeaea" : "#000000";
//   }, [darkMode]);

//   const textColor = darkMode ? "#eaeaea" : "#333";
//   const cardBg = darkMode ? "#1e1e1e" : "#ffffff";

//   return (
//     <>
//       <nav
//         ref={navRef}
//         style={{
//           ...styles.nav,
//           background: cardBg,
//           boxShadow: scrolled ? "0 4px 14px rgba(0,0,0,0.12)" : "none",
//           transition: "all 0.3s ease",
//         }}
//       >
//         {/* LOGO */}
//         <Link to="/" style={{ ...styles.logo, color: darkMode ? "#90caf9" : "#1a73e8" }}>
//           Sky<span style={styles.logoAccent}>Booker</span>
//         </Link>

//         {/* CENTER MENU */}
//         <div style={styles.centerMenu}>
//           {menuItems.map((item, idx) => (
//             <div
//               key={idx}
//               style={styles.menuItem}
//               onMouseLeave={() => setOpenDropdown(null)}
//             >
//               {item.to ? (
//                 <Link style={{ ...styles.menuLink, color: textColor }} to={item.to}>
//                   {item.label}
//                 </Link>
//               ) : (
//                 <span
//                   style={{ ...styles.menuLink, color: textColor, display: "flex", alignItems: "center", gap: 4 }}
//                   onClick={() => setOpenDropdown(openDropdown === idx ? null : idx)}
//                 >
//                   {item.label} <FaChevronDown style={{ transition: "transform 0.3s", transform: openDropdown === idx ? "rotate(180deg)" : "rotate(0deg)" }} />
//                 </span>
//               )}

//               {item.sub && openDropdown === idx && (
//                 <div style={{ ...styles.dropdown, background: cardBg }}>
//                   {item.sub.map((s, i) => (
//                     <Link
//                       key={i}
//                       to={s.to}
//                       style={{ ...styles.dropdownLink, color: textColor }}
//                     >
//                       {s.label}
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* RIGHT ICONS */}
//         {/* RIGHT ICONS */}
// <div style={styles.rightIcons}>
//   <span
//     style={styles.iconBtn}
//     onClick={() => setDarkMode(!darkMode)}
//     title="Toggle Dark Mode"
//   >
//     {darkMode ? "🌙" : "☀️"}
//   </span>

//   {/* Sign In navigates directly to login */}
//   {!isLoggedIn && (
//     <Link
//       to="/login"
//       style={{ ...styles.iconBtn, display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", color: darkMode ? "#eaeaea" : "#333" }}
//     >
//       <FaUser /> Sign In
//     </Link>
//   )}

//   {/* My Trips */}
//   <Link
//     to="/mybookings"
//     style={{ ...styles.iconBtn, display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", color: darkMode ? "#eaeaea" : "#333" }}
//   >
//     <FaSuitcase /> My Trips
//   </Link>

//   {/* Price Alerts */}
//   <Link
//     to="/pricealerts"
//     style={{ ...styles.iconBtn, display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", color: darkMode ? "#eaeaea" : "#333" }}
//   >
//     <FaBell /> Price Alerts
//   </Link>
// </div>

//       </nav>

//       {/* RIGHT DRAWER */}
//       {drawerOpen && (
//         <>
//           <div style={styles.overlay} onClick={() => setDrawerOpen(false)} />
//           <div style={{ ...styles.drawer, background: cardBg }}>
//             <h3 style={{ marginBottom: 20 }}>Menu</h3>
//             <div style={styles.drawerItem} onClick={() => setDarkMode(!darkMode)}>
//               {darkMode ? "🌙 Dark Mode On" : "☀️ Dark Mode Off"}
//             </div>
//             {menuItems.map((item, idx) => (
//               <div key={idx}>
//                 {item.to ? (
//                   <Link to={item.to} style={styles.drawerItem}>{item.label}</Link>
//                 ) : (
//                   <div style={{ ...styles.drawerItem, fontWeight: 600, marginTop: 10 }}>{item.label}</div>
//                 )}
//                 {item.sub && (
//                   <div style={{ paddingLeft: 15 }}>
//                     {item.sub.map((s, i) => (
//                       <Link key={i} to={s.to} style={styles.drawerItem}>• {s.label}</Link>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </>
//       )}
//     </>
//   );
// };

// const styles = {
//   nav: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "14px 6%",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//   },

//   logo: {
//     fontSize: "26px",
//     fontWeight: 700,
//     textDecoration: "none",
//   },
//   logoAccent: { color: "#ff9800" },

//   centerMenu: { display: "flex", gap: "28px" },
//   menuItem: { position: "relative" },

//   menuLink: {
//     cursor: "pointer",
//     textDecoration: "none",
//     fontSize: "15px",
//     fontWeight: 500,
//   },

//   dropdown: {
//     position: "absolute",
//     top: "36px",
//     borderRadius: "12px",
//     boxShadow: "0 10px 24px rgba(0,0,0,0.15)",
//     overflow: "hidden",
//     zIndex: 1000,
//     animation: "fadeIn 0.3s ease",
//   },

//   dropdownLink: {
//     display: "block",
//     padding: "12px 16px",
//     textDecoration: "none",
//   },

//   rightIcons: {
//     display: "flex",
//     alignItems: "center",
//     gap: "20px",
//   },

//   iconBtn: {
//     fontSize: "16px",
//     cursor: "pointer",
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//   },

//   overlay: {
//     position: "fixed",
//     inset: 0,
//     background: "rgba(0,0,0,0.45)",
//     zIndex: 999,
//   },

//   drawer: {
//     position: "fixed",
//     right: 0,
//     top: 0,
//     height: "100vh",
//     width: "280px",
//     padding: "24px",
//     zIndex: 1000,
//     boxShadow: "-6px 0 20px rgba(0,0,0,0.2)",
//   },

//   drawerItem: {
//     display: "block",
//     padding: "14px 0",
//     fontSize: "15px",
//     textDecoration: "none",
//     cursor: "pointer",
//   },
// };

// export default Navbar;



















// import React, { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import { FaChevronDown, FaUser, FaBell, FaSuitcase } from "react-icons/fa";


// const Navbar = ()=> {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [scrolled, setScrolled] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   const navRef = useRef(null);


//   useEffect(() => {
//   const checkLogin = () => {
//     setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
//   };

//   checkLogin(); // check on mount

//   // Listen for storage changes (if user logs in from another tab)
//   window.addEventListener('storage', checkLogin);

//   return () => window.removeEventListener('storage', checkLogin);
// }, []);




// const handleLogout = () => {
//   localStorage.removeItem('token');
//   localStorage.removeItem('isLoggedIn');
//   setIsLoggedIn(false);
// };


//   const menuItems = [
//     {
//       label: "Flights",
//       sub: [
//         { label: "Search Flights", to: "/flightssearch" },
//         { label: "Multi-City Flights", to: "/Multicityflight" },
//         { label: "Offers & Promotions", to: "/offers" },
//       ],
//     },
//     { label: "Manage Booking", to: "/managebooking" },
//     {
//       label: "Support",
//       sub: [
//         { label: "Contact Us", to: "/contact" },
//         { label: "FAQ", to: "/faq" },
//         { label: "Terms & Conditions", to: "/terms" },
//         { label: "About Us", to: "/Aboutus" },
//       ],
//     },
//   ];







//   /* Scroll shadow */
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   /* Dark mode body */
//   useEffect(() => {
//     document.body.style.background = darkMode ? "#121212" : "#ffffff";
//     document.body.style.color = darkMode ? "#eaeaea" : "#000000";
//   }, [darkMode]);

//   /* Click outside to close dropdown */
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (navRef.current && !navRef.current.contains(e.target)) {
//         setOpenDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   /* ESC key to close */
//   useEffect(() => {
//     const handleEsc = (e) => {
//       if (e.key === "Escape") setOpenDropdown(null);
//     };
//     document.addEventListener("keydown", handleEsc);
//     return () => document.removeEventListener("keydown", handleEsc);
//   }, []);

//   const textColor = darkMode ? "#eaeaea" : "#333";
//   const cardBg = darkMode ? "#1e1e1e" : "#ffffff";

//   return (
//     <nav
//       ref={navRef}
//       style={{
//         ...styles.nav,
//         background: cardBg,
//         boxShadow: scrolled ? "0 4px 14px rgba(0,0,0,0.12)" : "none",
//       }}
//     >
//       {/* LOGO */}
//       <Link to="/" style={{ ...styles.logo, color: darkMode ? "#90caf9" : "#1a73e8" }}>
//         Sky<span style={styles.logoAccent}>Booker</span>
//       </Link>

//       {/* CENTER MENU */}
//       <div style={styles.centerMenu}>
//         {menuItems.map((item, idx) => (
//           <div
//             key={idx}
//             style={styles.menuItem}
//             onMouseEnter={() => item.sub && setOpenDropdown(idx)}
//           >
//             {item.to ? (
//               <Link style={{ ...styles.menuLink, color: textColor }} to={item.to}>
//                 {item.label}
//               </Link>
//             ) : (
//               <button
//                 type="button"
//                 aria-haspopup="true"
//                 aria-expanded={openDropdown === idx}
//                 style={{ ...styles.menuBtn, color: textColor }}
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setOpenDropdown(openDropdown === idx ? null : idx);
//                 }}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     e.preventDefault();
//                     setOpenDropdown(openDropdown === idx ? null : idx);
//                   }
//                 }}
//               >
//                 {item.label}
//                 <FaChevronDown
//                   style={{
//                     marginLeft: 6,
//                     transition: "transform 0.3s",
//                     transform: openDropdown === idx ? "rotate(180deg)" : "rotate(0deg)",
//                   }}
//                 />
//               </button>
//             )}

//             {item.sub && openDropdown === idx && (
//               <div style={{ ...styles.dropdown, background: cardBg }}>
//                 {item.sub.map((s, i) => (
//                   <Link
//                     key={i}
//                     to={s.to}
//                     style={{ ...styles.dropdownLink, color: textColor }}
//                     onClick={() => setOpenDropdown(null)}
//                   >
//                     {s.label}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* RIGHT ICONS */}
//       <div style={styles.rightIcons}>
//         <span style={styles.iconBtn} onClick={() => setDarkMode(!darkMode)}>
//           {darkMode ? "🌙" : "☀️"}
//         </span>

//       {!isLoggedIn ? (
//   <Link to="/auth" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//     <FaUser /> Sign In
//   </Link>
// ) : (
//   <button onClick={handleLogout} style={{ ...styles.iconBtn, background: "none", border: "none", color: textColor }}>
//     <FaUser /> Logout
//   </button>
// )}



//         <Link to="/mybookings" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//           <FaSuitcase /> My Trips
//         </Link>

//         <Link to="/pricealerts" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//           <FaBell /> Price Alerts
//         </Link>
//       </div>
//     </nav>
//   );
// };

// const styles = {
//   nav: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "14px 6%",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//     fontFamily: "'Inter', 'Segoe UI', sans-serif",
//     transition: "all 0.3s ease",
//   },

//   logo: {
//     fontSize: "26px",
//     fontWeight: 700,
//     textDecoration: "none",
//     fontFamily: "'Poppins', 'Inter', sans-serif",
//   },

//   logoAccent: { color: "#ff9800" },

//   centerMenu: { display: "flex", gap: "28px" },
//   menuItem: { position: "relative" },

//   menuLink: {
//     textDecoration: "none",
//     fontSize: "15px",
//     fontWeight: 500,
//   },

//   menuBtn: {
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     fontSize: "15px",
//     fontWeight: 500,
//     display: "flex",
//     alignItems: "center",
//     fontFamily: "inherit",
//   },

//   dropdown: {
//     position: "absolute",
//     top: "42px",
//     borderRadius: "14px",
//     minWidth: "220px",
//     boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
//     overflow: "hidden",
//     animation: "fadeSlide 0.25s ease",
//   },

//   dropdownLink: {
//     display: "block",
//     padding: "14px 18px",
//     textDecoration: "none",
//     fontSize: "14px",
//   },

//   rightIcons: {
//     display: "flex",
//     alignItems: "center",
//     gap: "18px",
//   },

//   iconBtn: {
//     cursor: "pointer",
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "16px",
//   },
// };

// export default Navbar;


















// import React, { useState, useEffect, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaChevronDown, FaUser, FaBell, FaSuitcase } from "react-icons/fa";

// const Navbar = () => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [scrolled, setScrolled] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   const navRef = useRef(null);
//   const navigate = useNavigate();

//   // Check login status from localStorage
//   useEffect(() => {
//     const checkLogin = () => {
//       setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
//     };

//     checkLogin(); // check on mount
//     window.addEventListener("storage", checkLogin);

//     return () => window.removeEventListener("storage", checkLogin);
//   }, []);

//   // Handle logout
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("isLoggedIn");
//     setIsLoggedIn(false);
//     navigate("/"); // redirect to home after logout
//   };

//   const menuItems = [
//     {
//       label: "Flights",
//       sub: [
//         { label: "Search Flights", to: "/flightssearch" },
//         { label: "Multi-City Flights", to: "/Multicityflight" },
//         { label: "Offers & Promotions", to: "/offers" },
//       ],
//     },
//     { label: "Manage Booking", to: "/managebooking" },
//     {
//       label: "Support",
//       sub: [
//         { label: "Contact Us", to: "/contact" },
//         { label: "FAQ", to: "/faq" },
//         { label: "Terms & Conditions", to: "/terms" },
//         { label: "About Us", to: "/Aboutus" },
//       ],
//     },
//   ];

//   /* Scroll shadow */
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   /* Dark mode body */
//   useEffect(() => {
//     document.body.style.background = darkMode ? "#121212" : "#ffffff";
//     document.body.style.color = darkMode ? "#eaeaea" : "#000000";
//   }, [darkMode]);

//   /* Click outside to close dropdown */
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (navRef.current && !navRef.current.contains(e.target)) {
//         setOpenDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   /* ESC key to close */
//   useEffect(() => {
//     const handleEsc = (e) => {
//       if (e.key === "Escape") setOpenDropdown(null);
//     };
//     document.addEventListener("keydown", handleEsc);
//     return () => document.removeEventListener("keydown", handleEsc);
//   }, []);

//   const textColor = darkMode ? "#eaeaea" : "#333";
//   const cardBg = darkMode ? "#1e1e1e" : "#ffffff";

//   return (
//     <nav
//       ref={navRef}
//       style={{
//         ...styles.nav,
//         background: cardBg,
//         boxShadow: scrolled ? "0 4px 14px rgba(0,0,0,0.12)" : "none",
//       }}
//     >
//       {/* LOGO */}
//       <Link
//         to="/"
//         style={{ ...styles.logo, color: darkMode ? "#90caf9" : "#1a73e8" }}
//       >
//         Sky<span style={styles.logoAccent}>Booker</span>
//       </Link>

//       {/* CENTER MENU */}
//       <div style={styles.centerMenu}>
//         {menuItems.map((item, idx) => (
//           <div
//             key={idx}
//             style={styles.menuItem}
//             onMouseEnter={() => item.sub && setOpenDropdown(idx)}
//           >
//             {item.to ? (
//               <Link
//                 style={{ ...styles.menuLink, color: textColor }}
//                 to={item.to}
//               >
//                 {item.label}
//               </Link>
//             ) : (
//               <button
//                 type="button"
//                 aria-haspopup="true"
//                 aria-expanded={openDropdown === idx}
//                 style={{ ...styles.menuBtn, color: textColor }}
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setOpenDropdown(openDropdown === idx ? null : idx);
//                 }}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     e.preventDefault();
//                     setOpenDropdown(openDropdown === idx ? null : idx);
//                   }
//                 }}
//               >
//                 {item.label}
//                 <FaChevronDown
//                   style={{
//                     marginLeft: 6,
//                     transition: "transform 0.3s",
//                     transform:
//                       openDropdown === idx ? "rotate(180deg)" : "rotate(0deg)",
//                   }}
//                 />
//               </button>
//             )}

//             {item.sub && openDropdown === idx && (
//               <div style={{ ...styles.dropdown, background: cardBg }}>
//                 {item.sub.map((s, i) => (
//                   <Link
//                     key={i}
//                     to={s.to}
//                     style={{ ...styles.dropdownLink, color: textColor }}
//                     onClick={() => setOpenDropdown(null)}
//                   >
//                     {s.label}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* RIGHT ICONS */}
//       <div style={styles.rightIcons}>
//         <span style={styles.iconBtn} onClick={() => setDarkMode(!darkMode)}>
//           {darkMode ? "🌙" : "☀️"}
//         </span>

//         {!isLoggedIn ? (
//           <Link
//             to="/login"
//             style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}
//           >
//             <FaUser /> Sign In
//           </Link>
//         ) : (
//           <button
//             onClick={handleLogout}
//             style={{
//               ...styles.iconBtn,
//               background: "none",
//               border: "none",
//               color: textColor,
//             }}
//           >
//             <FaUser /> Logout
//           </button>
//         )}

//         <Link
//           to="/mybookings"
//           style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}
//         >
//           <FaSuitcase /> My Trips
//         </Link>

//         <Link
//           to="/pricealerts"
//           style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}
//         >
//           <FaBell /> Price Alerts
//         </Link>
//       </div>
//     </nav>
//   );
// };

// const styles = {
//   nav: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "14px 6%",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//     fontFamily: "'Inter', 'Segoe UI', sans-serif",
//     transition: "all 0.3s ease",
//   },

//   logo: {
//     fontSize: "26px",
//     fontWeight: 700,
//     textDecoration: "none",
//     fontFamily: "'Poppins', 'Inter', 'sans-serif",
//   },

//   logoAccent: { color: "#ff9800" },

//   centerMenu: { display: "flex", gap: "28px" },
//   menuItem: { position: "relative" },

//   menuLink: {
//     textDecoration: "none",
//     fontSize: "15px",
//     fontWeight: 500,
//   },

//   menuBtn: {
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     fontSize: "15px",
//     fontWeight: 500,
//     display: "flex",
//     alignItems: "center",
//     fontFamily: "inherit",
//   },

//   dropdown: {
//     position: "absolute",
//     top: "42px",
//     borderRadius: "14px",
//     minWidth: "220px",
//     boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
//     overflow: "hidden",
//     animation: "fadeSlide 0.25s ease",
//   },

//   dropdownLink: {
//     display: "block",
//     padding: "14px 18px",
//     textDecoration: "none",
//     fontSize: "14px",
//   },

//   rightIcons: {
//     display: "flex",
//     alignItems: "center",
//     gap: "18px",
//   },

//   iconBtn: {
//     cursor: "pointer",
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "16px",
//   },
// };

// export default Navbar;











// import React, { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import { FaChevronDown, FaUser, FaBell, FaSuitcase } from "react-icons/fa";

// const Navbar = () => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [scrolled, setScrolled] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [showLogoutConfirm, setShowLogoutConfirm] = useState(false); // popup state


//   const navRef = useRef(null);

//   // Check login status from localStorage
//   useEffect(() => {
//     const checkLogin = () => {
//       setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
//     };
//     checkLogin();
//     window.addEventListener('storage', checkLogin);
//     return () => window.removeEventListener('storage', checkLogin);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('isLoggedIn');
//     setIsLoggedIn(false);
//     setShowLogoutConfirm(false);
//   };

//   const menuItems = [
//     {
//       label: "Flights",
//       sub: [
//         { label: "Search Flights", to: "/flightssearch" },
//         { label: "Multi-City Flights", to: "/Multicityflight" },
//         { label: "Offers & Promotions", to: "/offers" },
//       ],
//     },
//     { label: "Manage Booking", to: "/managebooking" },
//     {
//       label: "Support",
//       sub: [
//         { label: "Contact Us", to: "/contact" },
//         { label: "FAQ", to: "/faq" },
//         { label: "Terms & Conditions", to: "/terms" },
//         { label: "About Us", to: "/Aboutus" },
//       ],
//     },
//   ];

//   // Scroll shadow
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Dark mode
//   useEffect(() => {
//     document.body.style.background = darkMode ? "#121212" : "#ffffff";
//     document.body.style.color = darkMode ? "#eaeaea" : "#000000";
//   }, [darkMode]);

//   // Click outside dropdown
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (navRef.current && !navRef.current.contains(e.target)) {
//         setOpenDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // ESC key close dropdown
//   useEffect(() => {
//     const handleEsc = (e) => {
//       if (e.key === "Escape") setOpenDropdown(null);
//     };
//     document.addEventListener("keydown", handleEsc);
//     return () => document.removeEventListener("keydown", handleEsc);
//   }, []);

//   const textColor = darkMode ? "#eaeaea" : "#333";
//   const cardBg = darkMode ? "#1e1e1e" : "#ffffff";

//   return (
//     <nav
//       ref={navRef}
//       style={{
//         ...styles.nav,
//         background: cardBg,
//         boxShadow: scrolled ? "0 4px 14px rgba(0,0,0,0.12)" : "none",
//       }}
//     >
//       {/* LOGO */}
//       <Link to="/" style={{ ...styles.logo, color: darkMode ? "#90caf9" : "#1a73e8" }}>
//         Sky<span style={styles.logoAccent}>Booker</span>
//       </Link>

//       {/* CENTER MENU */}
//       <div style={styles.centerMenu}>
//         {menuItems.map((item, idx) => (
//           <div
//             key={idx}
//             style={styles.menuItem}
//             onMouseEnter={() => item.sub && setOpenDropdown(idx)}
//           >
//             {item.to ? (
//               <Link style={{ ...styles.menuLink, color: textColor }} to={item.to}>
//                 {item.label}
//               </Link>
//             ) : (
//               <button
//                 type="button"
//                 aria-haspopup="true"
//                 aria-expanded={openDropdown === idx}
//                 style={{ ...styles.menuBtn, color: textColor }}
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setOpenDropdown(openDropdown === idx ? null : idx);
//                 }}
//               >
//                 {item.label}
//                 <FaChevronDown
//                   style={{
//                     marginLeft: 6,
//                     transition: "transform 0.3s",
//                     transform: openDropdown === idx ? "rotate(180deg)" : "rotate(0deg)",
//                   }}
//                 />
//               </button>
//             )}

//             {item.sub && openDropdown === idx && (
//               <div style={{ ...styles.dropdown, background: cardBg }}>
//                 {item.sub.map((s, i) => (
//                   <Link
//                     key={i}
//                     to={s.to}
//                     style={{ ...styles.dropdownLink, color: textColor }}
//                     onClick={() => setOpenDropdown(null)}
//                   >
//                     {s.label}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* RIGHT ICONS */}

//       <div style={styles.rightIcons}>
//         <span style={styles.iconBtn} onClick={() => setDarkMode(!darkMode)}>
//           {darkMode ? "🌙" : "☀️"}
//         </span>

//         {!isLoggedIn ? (
//           <Link to="/login" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>


//             <FaUser /> Sign In
//           </Link>
//         ) : (
//           <>
//             {/* USER ICON */}
//             {/* <span style={{ ...styles.iconBtn, fontWeight: 600 }}>👤</span> */}

//             {/* LOGOUT BUTTON */}
//             <button
//               onClick={() => setShowLogoutConfirm(true)}
//               style={{ ...styles.iconBtn, background: "none", border: "none", color: textColor }}
//             >
//                👤 Logout
//             </button>
//           </>
//         )}

//         <Link to="/mybookings" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//           <FaSuitcase /> My Trips
//         </Link>

//         <Link to="/pricealerts" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//           <FaBell /> Price Alerts
//         </Link>
//       </div>

//       {/* LOGOUT CONFIRM POPUP */}
//       {showLogoutConfirm && (
//         <div style={styles.popupOverlay}>
//           <div style={styles.popup}>
//             <p>Are you sure you want to logout?</p>
//             <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
//               <button onClick={handleLogout} style={styles.confirmBtn}>Yes</button>
//               <button onClick={() => setShowLogoutConfirm(false)} style={styles.cancelBtn}>No</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// const styles = {
//   nav: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "14px 6%",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//     fontFamily: "'Inter', 'Segoe UI', sans-serif",
//     transition: "all 0.3s ease",
//   },

//   logo: { fontSize: "26px", fontWeight: 700, textDecoration: "none", fontFamily: "'Poppins', 'Inter', sans-serif" },
//   logoAccent: { color: "#ff9800" },
//   centerMenu: { display: "flex", gap: "28px" },
//   menuItem: { position: "relative" },
//   menuLink: { textDecoration: "none", fontSize: "15px", fontWeight: 500 },
//   menuBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "15px", fontWeight: 500, display: "flex", alignItems: "center", fontFamily: "inherit" },
//   dropdown: { position: "absolute", top: "42px", borderRadius: "14px", minWidth: "220px", boxShadow: "0 12px 30px rgba(0,0,0,0.18)", overflow: "hidden", animation: "fadeSlide 0.25s ease" },
//   dropdownLink: { display: "block", padding: "14px 18px", textDecoration: "none", fontSize: "14px" },
//   rightIcons: { display: "flex", alignItems: "center", gap: "18px" },
//   iconBtn: { cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", fontSize: "16px" },

//   // POPUP STYLES
//   popupOverlay: {
//     position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
//     background: "rgba(0,0,0,0.45)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000
//   },
//   popup: {
//     background: "#fff", padding: 24, borderRadius: 12, width: 300, textAlign: "center", boxShadow: "0 12px 24px rgba(0,0,0,0.3)"
//   },
//   confirmBtn: { background: "#1a73e8", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" },
//   cancelBtn: { background: "#ccc", color: "#333", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" },
// };

// export default Navbar;




















// import React, { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import { FaChevronDown, FaUser, FaBell, FaSuitcase } from "react-icons/fa";

// const Navbar = () => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [scrolled, setScrolled] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [userName, setUserName] = useState("");
//   const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

//   const navRef = useRef(null);

//   // Check login status + username from localStorage
//   useEffect(() => {
//     const checkLogin = () => {
//       const logged = localStorage.getItem("isLoggedIn") === "true";
//       setIsLoggedIn(logged);
//       setUserName(localStorage.getItem("userName") || "");
//     };

//     checkLogin();
//     window.addEventListener("storage", checkLogin);
//     return () => window.removeEventListener("storage", checkLogin);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("isLoggedIn");
//     localStorage.removeItem("userName");
//     setIsLoggedIn(false);
//     setShowLogoutConfirm(false);
//   };

//   const menuItems = [
//     {
//       label: "Flights",
//       sub: [
//         { label: "Search Flights", to: "/flightssearch" },
//         { label: "Multi-City Flights", to: "/Multicityflight" },
//         { label: "Offers & Promotions", to: "/offers" },
//       ],
//     },
//     { label: "Manage Booking", to: "/managebooking" },
//     {
//       label: "Support",
//       sub: [
//         { label: "Contact Us", to: "/contact" },
//         { label: "FAQ", to: "/faq" },
//         { label: "Terms & Conditions", to: "/terms" },
//         { label: "About Us", to: "/Aboutus" },
//       ],
//     },
//   ];

//   // Scroll shadow
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Dark mode
//   useEffect(() => {
//     document.body.style.background = darkMode ? "#121212" : "#ffffff";
//     document.body.style.color = darkMode ? "#eaeaea" : "#000000";
//   }, [darkMode]);

//   // Click outside dropdown
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (navRef.current && !navRef.current.contains(e.target)) {
//         setOpenDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const textColor = darkMode ? "#eaeaea" : "#333";
//   const cardBg = darkMode ? "#1e1e1e" : "#ffffff";

//   return (
//     <nav
//       ref={navRef}
//       style={{
//         ...styles.nav,
//         background: cardBg,
//         boxShadow: scrolled ? "0 4px 14px rgba(0,0,0,0.12)" : "none",
//       }}
//     >
//       {/* LOGO */}
//       <Link to="/" style={{ ...styles.logo, color: darkMode ? "#90caf9" : "#1a73e8" }}>
//         Sky<span style={styles.logoAccent}>Booker</span>
//       </Link>

//       {/* CENTER MENU */}
//       <div style={styles.centerMenu}>
//         {menuItems.map((item, idx) => (
//           <div
//             key={idx}
//             style={styles.menuItem}
//             onMouseEnter={() => item.sub && setOpenDropdown(idx)}
//           >
//             {item.to ? (
//               <Link style={{ ...styles.menuLink, color: textColor }} to={item.to}>
//                 {item.label}
//               </Link>
//             ) : (
//               <button
//                 type="button"
//                 style={{ ...styles.menuBtn, color: textColor }}
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setOpenDropdown(openDropdown === idx ? null : idx);
//                 }}
//               >
//                 {item.label}
//                 <FaChevronDown
//                   style={{
//                     marginLeft: 6,
//                     transition: "transform 0.3s",
//                     transform: openDropdown === idx ? "rotate(180deg)" : "rotate(0deg)",
//                   }}
//                 />
//               </button>
//             )}

//             {item.sub && openDropdown === idx && (
//               <div style={{ ...styles.dropdown, background: cardBg }}>
//                 {item.sub.map((s, i) => (
//                   <Link
//                     key={i}
//                     to={s.to}
//                     style={{ ...styles.dropdownLink, color: textColor }}
//                     onClick={() => setOpenDropdown(null)}
//                   >
//                     {s.label}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* RIGHT ICONS */}
//       <div style={styles.rightIcons}>
//         <span style={styles.iconBtn} onClick={() => setDarkMode(!darkMode)}>
//           {darkMode ? "🌙" : "☀️"}
//         </span>

//         {!isLoggedIn ? (
//           <Link to="/login" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//             <FaUser /> Sign In
//           </Link>
//         ) : (
//           <>
//             {/* SHOW USER NAME */}
//             <span style={{ ...styles.iconBtn, fontWeight: 600 }}>
//               👤 {userName}
//             </span>

//             {/* LOGOUT BUTTON */}
//             <button
//               onClick={() => setShowLogoutConfirm(true)}
//               style={{ ...styles.iconBtn, background: "none", border: "none", color: textColor }}
//             >
//               Logout
//             </button>
//           </>
//         )}

//         <Link to="/mybookings" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//           <FaSuitcase /> My Trips
//         </Link>

//         <Link to="/pricealerts" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//           <FaBell /> Price Alerts
//         </Link>
//       </div>

//       {/* LOGOUT CONFIRM POPUP */}
//       {showLogoutConfirm && (
//         <div style={styles.popupOverlay}>
//           <div style={styles.popup}>
//             <p>Are you sure you want to logout?</p>
//             <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
//               <button onClick={handleLogout} style={styles.confirmBtn}>Yes</button>
//               <button onClick={() => setShowLogoutConfirm(false)} style={styles.cancelBtn}>No</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// const styles = {
//   nav: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "14px 6%",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//     fontFamily: "'Inter', 'Segoe UI', sans-serif",
//     transition: "all 0.3s ease",
//   },
//   logo: { fontSize: "26px", fontWeight: 700, textDecoration: "none" },
//   logoAccent: { color: "#ff9800" },
//   centerMenu: { display: "flex", gap: "28px" },
//   menuItem: { position: "relative" },
//   menuLink: { textDecoration: "none", fontSize: "15px", fontWeight: 500 },
//   menuBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "15px", fontWeight: 500, display: "flex", alignItems: "center" },
//   dropdown: { position: "absolute", top: "42px", borderRadius: "14px", minWidth: "220px", boxShadow: "0 12px 30px rgba(0,0,0,0.18)", overflow: "hidden" },
//   dropdownLink: { display: "block", padding: "14px 18px", textDecoration: "none", fontSize: "14px" },
//   rightIcons: { display: "flex", alignItems: "center", gap: "18px" },
//   iconBtn: { cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", fontSize: "16px" },
//   popupOverlay: {
//     position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
//     background: "rgba(0,0,0,0.45)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000
//   },
//   popup: {
//     background: "#fff", padding: 24, borderRadius: 12, width: 300, textAlign: "center", boxShadow: "0 12px 24px rgba(0,0,0,0.3)"
//   },
//   confirmBtn: { background: "#1a73e8", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" },
//   cancelBtn: { background: "#ccc", color: "#333", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" },
// };

// export default Navbar;





























// import React, { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import { FaChevronDown, FaUser, FaBell, FaSuitcase } from "react-icons/fa";
// import { jwtDecode } from "jwt-decode";


// const Navbar = () => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [scrolled, setScrolled] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [userName, setUserName] = useState("");
//   const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

//   const navRef = useRef(null);

//   // ✅ Check login status + decode JWT safely
//   useEffect(() => {
//     const checkLogin = () => {
//       const token = localStorage.getItem("token");

//       if (token && token.split(".").length === 3) {
//         try {
//          const decoded = jwtDecode(token);

//           // Adjust according to backend payload
//           const name =
//             decoded.username ||
//             decoded.name ||
//             decoded.sub ||
//             decoded.email ||
//             "";

//           setUserName(name);
//           setIsLoggedIn(true);

//           localStorage.setItem("userName", name);
//           localStorage.setItem("isLoggedIn", "true");
//         } catch (error) {
//           console.log("Invalid JWT Token");
//           setIsLoggedIn(false);
//         }
//       } else {
//         setIsLoggedIn(false);
//       }
//     };

//     checkLogin();
//     window.addEventListener("storage", checkLogin);
//     return () => window.removeEventListener("storage", checkLogin);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("isLoggedIn");
//     localStorage.removeItem("userName");
//     setIsLoggedIn(false);
//     setUserName("");
//     setShowLogoutConfirm(false);
//   };

//   const menuItems = [
//     {
//       label: "Flights",
//       sub: [
//         { label: "Search Flights", to: "/flightssearch" },
//         { label: "Multi-City Flights", to: "/Multicityflight" },
//         { label: "Offers & Promotions", to: "/offers" },
//       ],
//     },
//     { label: "Manage Booking", to: "/managebooking" },
//     {
//       label: "Support",
//       sub: [
//         { label: "Contact Us", to: "/contact" },
//         { label: "FAQ", to: "/faq" },
//         { label: "Terms & Conditions", to: "/terms" },
//         { label: "About Us", to: "/Aboutus" },
//       ],
//     },
//   ];

//   // Scroll shadow
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Dark mode
//   useEffect(() => {
//     document.body.style.background = darkMode ? "#121212" : "#ffffff";
//     document.body.style.color = darkMode ? "#eaeaea" : "#000000";
//   }, [darkMode]);

//   // Click outside dropdown
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (navRef.current && !navRef.current.contains(e.target)) {
//         setOpenDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const textColor = darkMode ? "#eaeaea" : "#333";
//   const cardBg = darkMode ? "#1e1e1e" : "#ffffff";

//   return (
//     <nav
//       ref={navRef}
//       style={{
//         ...styles.nav,
//         background: cardBg,
//         boxShadow: scrolled ? "0 4px 14px rgba(0,0,0,0.12)" : "none",
//       }}
//     >
//       {/* LOGO */}
//       <Link
//         to="/"
//         style={{
//           ...styles.logo,
//           color: darkMode ? "#90caf9" : "#1a73e8",
//         }}
//       >
//         Sky<span style={styles.logoAccent}>Booker</span>
//       </Link>

//       {/* CENTER MENU */}
//       <div style={styles.centerMenu}>
//         {menuItems.map((item, idx) => (
//           <div
//             key={idx}
//             style={styles.menuItem}
//             onMouseEnter={() => item.sub && setOpenDropdown(idx)}
//           >
//             {item.to ? (
//               <Link
//                 style={{ ...styles.menuLink, color: textColor }}
//                 to={item.to}
//               >
//                 {item.label}
//               </Link>
//             ) : (
//               <button
//                 type="button"
//                 style={{ ...styles.menuBtn, color: textColor }}
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setOpenDropdown(openDropdown === idx ? null : idx);
//                 }}
//               >
//                 {item.label}
//                 <FaChevronDown
//                   style={{
//                     marginLeft: 6,
//                     transition: "transform 0.3s",
//                     transform:
//                       openDropdown === idx
//                         ? "rotate(180deg)"
//                         : "rotate(0deg)",
//                   }}
//                 />
//               </button>
//             )}

//             {item.sub && openDropdown === idx && (
//               <div
//                 style={{
//                   ...styles.dropdown,
//                   background: cardBg,
//                 }}
//               >
//                 {item.sub.map((s, i) => (
//                   <Link
//                     key={i}
//                     to={s.to}
//                     style={{
//                       ...styles.dropdownLink,
//                       color: textColor,
//                     }}
//                     onClick={() => setOpenDropdown(null)}
//                   >
//                     {s.label}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* RIGHT ICONS */}
//       <div style={styles.rightIcons}>
//         <span
//           style={styles.iconBtn}
//           onClick={() => setDarkMode(!darkMode)}
//         >
//           {darkMode ? "🌙" : "☀️"}
//         </span>

//         {!isLoggedIn ? (
//           <Link
//             to="/login"
//             style={{
//               ...styles.iconBtn,
//               textDecoration: "none",
//               color: textColor,
//             }}
//           >
//             <FaUser /> Sign In
//           </Link>
//         ) : (
//           <>
//             <span
//               style={{
//                 ...styles.iconBtn,
//                 fontWeight: 600,
//               }}
//             >
//               👤 {userName}
//             </span>

//             <button
//               onClick={() => setShowLogoutConfirm(true)}
//               style={{
//                 ...styles.iconBtn,
//                 background: "none",
//                 border: "none",
//                 color: textColor,
//               }}
//             >
//               Logout
//             </button>
//           </>
//         )}

//         <Link
//           to="/mybookings"
//           style={{
//             ...styles.iconBtn,
//             textDecoration: "none",
//             color: textColor,
//           }}
//         >
//           <FaSuitcase /> My Trips
//         </Link>

//         <Link
//           to="/pricealerts"
//           style={{
//             ...styles.iconBtn,
//             textDecoration: "none",
//             color: textColor,
//           }}
//         >
//           <FaBell /> Price Alerts
//         </Link>
//       </div>

//       {/* LOGOUT CONFIRM POPUP */}
//       {showLogoutConfirm && (
//         <div style={styles.popupOverlay}>
//           <div style={styles.popup}>
//             <p>Are you sure you want to logout?</p>
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 marginTop: 20,
//               }}
//             >
//               <button
//                 onClick={handleLogout}
//                 style={styles.confirmBtn}
//               >
//                 Yes
//               </button>
//               <button
//                 onClick={() =>
//                   setShowLogoutConfirm(false)
//                 }
//                 style={styles.cancelBtn}
//               >
//                 No
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// const styles = {
//   nav: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "14px 6%",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//     fontFamily: "'Inter', 'Segoe UI', sans-serif",
//     transition: "all 0.3s ease",
//   },
//   logo: {
//     fontSize: "26px",
//     fontWeight: 700,
//     textDecoration: "none",
//   },
//   logoAccent: { color: "#ff9800" },
//   centerMenu: { display: "flex", gap: "28px" },
//   menuItem: { position: "relative" },
//   menuLink: {
//     textDecoration: "none",
//     fontSize: "15px",
//     fontWeight: 500,
//   },
//   menuBtn: {
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     fontSize: "15px",
//     fontWeight: 500,
//     display: "flex",
//     alignItems: "center",
//   },
//   dropdown: {
//     position: "absolute",
//     top: "42px",
//     borderRadius: "14px",
//     minWidth: "220px",
//     boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
//     overflow: "hidden",
//   },
//   dropdownLink: {
//     display: "block",
//     padding: "14px 18px",
//     textDecoration: "none",
//     fontSize: "14px",
//   },
//   rightIcons: {
//     display: "flex",
//     alignItems: "center",
//     gap: "18px",
//   },
//   iconBtn: {
//     cursor: "pointer",
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "16px",
//   },
//   popupOverlay: {
//     position: "fixed",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     background: "rgba(0,0,0,0.45)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     zIndex: 2000,
//   },
//   popup: {
//     background: "#fff",
//     padding: 24,
//     borderRadius: 12,
//     width: 300,
//     textAlign: "center",
//     boxShadow: "0 12px 24px rgba(0,0,0,0.3)",
//   },
//   confirmBtn: {
//     background: "#1a73e8",
//     color: "#fff",
//     border: "none",
//     padding: "10px 20px",
//     borderRadius: 8,
//     cursor: "pointer",
//   },
//   cancelBtn: {
//     background: "#ccc",
//     color: "#333",
//     border: "none",
//     padding: "10px 20px",
//     borderRadius: 8,
//     cursor: "pointer",
//   },
// };

// export default Navbar;





// import React, { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import { FaChevronDown, FaUser, FaBell, FaSuitcase } from "react-icons/fa";
// import { jwtDecode } from "jwt-decode";

// const Navbar = () => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [scrolled, setScrolled] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [userName, setUserName] = useState("");
//   const [role, setRole] = useState("");   // ✅ ADDED ROLE STATE
//   const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

//   const navRef = useRef(null);

//   // ✅ Check login status + decode JWT safely
//   useEffect(() => {
//     const checkLogin = () => {
//       const token = localStorage.getItem("token");

//       if (token && token.split(".").length === 3) {
//         try {
//           const decoded = jwtDecode(token);

//           const name =
//             decoded.username ||
//             decoded.name ||
//             decoded.sub ||
//             decoded.email ||
//             "";

//           // ✅ READ ROLE FROM TOKEN OR LOCALSTORAGE
//           const roleFromToken = decoded.role || localStorage.getItem("role") || "USER";

//           setRole(roleFromToken);
//           setUserName(name);
//           setIsLoggedIn(true);

//           localStorage.setItem("userName", name);
//           localStorage.setItem("isLoggedIn", "true");
//           localStorage.setItem("role", roleFromToken);
//         } catch (error) {
//           console.log("Invalid JWT Token");
//           setIsLoggedIn(false);
//         }
//       } else {
//         setIsLoggedIn(false);
//       }
//     };

//     checkLogin();
//     window.addEventListener("storage", checkLogin);
//     return () => window.removeEventListener("storage", checkLogin);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("isLoggedIn");
//     localStorage.removeItem("userName");
//     localStorage.removeItem("role");   // ✅ remove role too
//     setIsLoggedIn(false);
//     setUserName("");
//     setRole("");
//     setShowLogoutConfirm(false);
//   };

//   const menuItems = [
//     {
//       label: "Flights",
//       sub: [
//         { label: "Search Flights", to: "/flightssearch" },
//         { label: "Multi-City Flights", to: "/Multicityflight" },
//         { label: "Offers & Promotions", to: "/offers" },
//       ],
//     },
//     { label: "Manage Booking", to: "/managebooking" },
//     {
//       label: "Support",
//       sub: [
//         { label: "Contact Us", to: "/contact" },
//         { label: "FAQ", to: "/faq" },
//         { label: "Terms & Conditions", to: "/terms" },
//         { label: "About Us", to: "/Aboutus" },
//       ],
//     },
//   ];

//   // Scroll shadow
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Dark mode
//   useEffect(() => {
//     document.body.style.background = darkMode ? "#121212" : "#ffffff";
//     document.body.style.color = darkMode ? "#eaeaea" : "#000000";
//   }, [darkMode]);

//   // Click outside dropdown
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (navRef.current && !navRef.current.contains(e.target)) {
//         setOpenDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const textColor = darkMode ? "#eaeaea" : "#333";
//   const cardBg = darkMode ? "#1e1e1e" : "#ffffff";

//   return (
//     <nav
//       ref={navRef}
//       style={{
//         ...styles.nav,
//         background: cardBg,
//         boxShadow: scrolled ? "0 4px 14px rgba(0,0,0,0.12)" : "none",
//       }}
//     >
//       {/* LOGO */}
//       <Link
//         to="/"
//         style={{
//           ...styles.logo,
//           color: darkMode ? "#90caf9" : "#1a73e8",
//         }}
//       >
//         Sky<span style={styles.logoAccent}>Booker</span>
//       </Link>

//       {/* CENTER MENU */}
//       <div style={styles.centerMenu}>
//         {menuItems.map((item, idx) => (
//           <div
//             key={idx}
//             style={styles.menuItem}
//             onMouseEnter={() => item.sub && setOpenDropdown(idx)}
//           >
//             {item.to ? (
//               <Link style={{ ...styles.menuLink, color: textColor }} to={item.to}>
//                 {item.label}
//               </Link>
//             ) : (
//               <button
//                 type="button"
//                 style={{ ...styles.menuBtn, color: textColor }}
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setOpenDropdown(openDropdown === idx ? null : idx);
//                 }}
//               >
//                 {item.label}
//                 <FaChevronDown
//                   style={{
//                     marginLeft: 6,
//                     transition: "transform 0.3s",
//                     transform: openDropdown === idx ? "rotate(180deg)" : "rotate(0deg)",
//                   }}
//                 />
//               </button>
//             )}

//             {item.sub && openDropdown === idx && (
//               <div style={{ ...styles.dropdown, background: cardBg }}>
//                 {item.sub.map((s, i) => (
//                   <Link
//                     key={i}
//                     to={s.to}
//                     style={{ ...styles.dropdownLink, color: textColor }}
//                     onClick={() => setOpenDropdown(null)}
//                   >
//                     {s.label}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* RIGHT ICONS */}
//       <div style={styles.rightIcons}>
//         <span style={styles.iconBtn} onClick={() => setDarkMode(!darkMode)}>
//           {darkMode ? "🌙" : "☀️"}
//         </span>

//         {!isLoggedIn ? (
//           <Link to="/login" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//             <FaUser /> Sign In
//           </Link>
//         ) : (
//           <>
//             <span style={{ ...styles.iconBtn, fontWeight: 600 }}>
//               👤 {userName}
//             </span>

//             {/* ✅ ADMIN LINK AUTO SHOW */}
//             {role === "ADMIN" && (
//               <Link
//                 to="/admin"
//                 style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}
//               >
//                 Admin Panel
//               </Link>
//             )}

//             <button
//               onClick={() => setShowLogoutConfirm(true)}
//               style={{ ...styles.iconBtn, background: "none", border: "none", color: textColor }}
//             >
//               Logout
//             </button>
//           </>
//         )}

//         <Link to="/mybookings" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//           <FaSuitcase /> My Trips
//         </Link>

//         <Link to="/pricealerts" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//           <FaBell /> Price Alerts
//         </Link>
//       </div>

//       {/* LOGOUT CONFIRM POPUP */}
//       {showLogoutConfirm && (
//         <div style={styles.popupOverlay}>
//           <div style={styles.popup}>
//             <p>Are you sure you want to logout?</p>
//             <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
//               <button onClick={handleLogout} style={styles.confirmBtn}>Yes</button>
//               <button onClick={() => setShowLogoutConfirm(false)} style={styles.cancelBtn}>No</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// const styles = { /* ✅ YOUR ORIGINAL STYLES UNCHANGED */
//   nav: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 6%", position: "sticky", top: 0, zIndex: 1000, fontFamily: "'Inter', 'Segoe UI', sans-serif", transition: "all 0.3s ease" },
//   logo: { fontSize: "26px", fontWeight: 700, textDecoration: "none" },
//   logoAccent: { color: "#ff9800" },
//   centerMenu: { display: "flex", gap: "28px" },
//   menuItem: { position: "relative" },
//   menuLink: { textDecoration: "none", fontSize: "15px", fontWeight: 500 },
//   menuBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "15px", fontWeight: 500, display: "flex", alignItems: "center" },
//   dropdown: { position: "absolute", top: "42px", borderRadius: "14px", minWidth: "220px", boxShadow: "0 12px 30px rgba(0,0,0,0.18)", overflow: "hidden" },
//   dropdownLink: { display: "block", padding: "14px 18px", textDecoration: "none", fontSize: "14px" },
//   rightIcons: { display: "flex", alignItems: "center", gap: "18px" },
//   iconBtn: { cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", fontSize: "16px" },
//   popupOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.45)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000 },
//   popup: { background: "#fff", padding: 24, borderRadius: 12, width: 300, textAlign: "center", boxShadow: "0 12px 24px rgba(0,0,0,0.3)" },
//   confirmBtn: { background: "#1a73e8", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" },
//   cancelBtn: { background: "#ccc", color: "#333", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" }
// };

// export default Navbar;






































import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaChevronDown, FaUser, FaBell, FaSuitcase } from "react-icons/fa";
import { jwtDecode } from "jwt-decode";

const Navbar = () => {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [role, setRole] = useState(""); // "ADMIN" or "USER"
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const navRef = useRef(null);

  // ✅ Check login + decode JWT
  useEffect(() => {
    const checkLogin = () => {
      const token = localStorage.getItem("token");
      if (token && token.split(".").length === 3) {
        try {
          const decoded = jwtDecode(token);
          const name = decoded.username || decoded.name || decoded.sub || decoded.email || "";
         const roleFromToken = decoded.role || localStorage.getItem("role") || "";

          setRole(roleFromToken);
          setUserName(name);
          setIsLoggedIn(true);

          localStorage.setItem("userName", name);
          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("role", roleFromToken);
        } catch (error) {
          console.log("Invalid JWT");
          setIsLoggedIn(false);
        }
      } else {
        setIsLoggedIn(false);
      }
    };

    checkLogin();
    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Dark mode
  useEffect(() => {
    document.body.style.background = darkMode ? "#121212" : "#ffffff";
    document.body.style.color = darkMode ? "#eaeaea" : "#000000";
  }, [darkMode]);

  // Click outside dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    setUserName("");
    setRole("");
    setShowLogoutConfirm(false);
    navigate("/");
  };

  const menuItems = [
    {
      label: "Flights",
      sub: [
        { label: "Search Flights", to: "/flightssearch" },
        { label: "Multi-City Flights", to: "/Multicityflight" },
        { label: "Offers & Promotions", to: "/offers" },
      ],
    },
    { label: "Manage Booking", to: "/managebooking" },
    {
      label: "Support",
      sub: [
        { label: "Contact Us", to: "/contact" },
        { label: "FAQ", to: "/faq" },
        { label: "Terms & Conditions", to: "/terms" },
        { label: "About Us", to: "/Aboutus" },
      ],
    },
  ];

  const textColor = darkMode ? "#eaeaea" : "#333";
  const cardBg = darkMode ? "#1e1e1e" : "#ffffff";

  return (
    <nav
      ref={navRef}
      style={{
        ...styles.nav,
        background: cardBg,
        boxShadow: scrolled ? "0 4px 14px rgba(0,0,0,0.12)" : "none",
      }}
    >
      {/* LOGO */}
      <Link to="/" style={{ ...styles.logo, color: darkMode ? "#90caf9" : "#1a73e8" }}>
        Sky<span style={styles.logoAccent}>Booker</span>
      </Link>

      {/* CENTER MENU */}
      <div style={styles.centerMenu}>
        {menuItems.map((item, idx) => (
          <div
            key={idx}
            style={styles.menuItem}
            onMouseEnter={() => item.sub && setOpenDropdown(idx)}
          >
            {item.to ? (
              <Link style={{ ...styles.menuLink, color: textColor }} to={item.to}>
                {item.label}
              </Link>
            ) : (
              <button
                type="button"
                style={{ ...styles.menuBtn, color: textColor }}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown(openDropdown === idx ? null : idx);
                }}
              >
                {item.label}
                <FaChevronDown
                  style={{
                    marginLeft: 6,
                    transition: "transform 0.3s",
                    transform: openDropdown === idx ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              </button>
            )}

            {item.sub && openDropdown === idx && (
              <div style={{ ...styles.dropdown, background: cardBg }}>
                {item.sub.map((s, i) => (
                  <Link
                    key={i}
                    to={s.to}
                    style={{ ...styles.dropdownLink, color: textColor }}
                    onClick={() => setOpenDropdown(null)}
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* RIGHT ICONS */}
      <div style={styles.rightIcons}>
        <span style={styles.iconBtn} onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "🌙" : "☀️"}
        </span>

        {!isLoggedIn ? (
          <Link
            to="/login"
            style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}
          >
            <FaUser /> Sign In
          </Link>
        ) : (
          <>
            <span style={{ ...styles.iconBtn, fontWeight: 600 }}>👤 {userName}</span>


     {role === "ROLE_ADMIN" && (
              <Link
                to="/admin"
                style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}
              >
                Admin Panel
              </Link>
            )}

            <button
              onClick={() => setShowLogoutConfirm(true)}
              style={{ ...styles.iconBtn, background: "none", border: "none", color: textColor }}
            >
              Logout
            </button>
          </>
        )}

        {isLoggedIn && (
          <>
            <Link
              to="/mybookings"
              style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}
            >
              <FaSuitcase /> My Trips
            </Link>

            <Link
              to="/pricealerts"
              style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}
            >
              <FaBell /> Price Alerts
            </Link>
          </>
        )}
      </div>

      {/* LOGOUT CONFIRM */}
      {showLogoutConfirm && (
        <div style={styles.popupOverlay}>
          <div style={styles.popup}>
            <p>Are you sure you want to logout?</p>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
              <button onClick={handleLogout} style={styles.confirmBtn}>Yes</button>
              <button onClick={() => setShowLogoutConfirm(false)} style={styles.cancelBtn}>No</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const styles = { /* ORIGINAL STYLES UNCHANGED */
  nav: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 6%", position: "sticky", top: 0, zIndex: 1000, fontFamily: "'Inter', 'Segoe UI', sans-serif", transition: "all 0.3s ease" },
  logo: { fontSize: "26px", fontWeight: 700, textDecoration: "none" },
  logoAccent: { color: "#ff9800" },
  centerMenu: { display: "flex", gap: "28px" },
  menuItem: { position: "relative" },
  menuLink: { textDecoration: "none", fontSize: "15px", fontWeight: 500 },
  menuBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "15px", fontWeight: 500, display: "flex", alignItems: "center" },
  dropdown: { position: "absolute", top: "42px", borderRadius: "14px", minWidth: "220px", boxShadow: "0 12px 30px rgba(0,0,0,0.18)", overflow: "hidden" },
  dropdownLink: { display: "block", padding: "14px 18px", textDecoration: "none", fontSize: "14px" },
  rightIcons: { display: "flex", alignItems: "center", gap: "18px" },
  iconBtn: { cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", fontSize: "16px" },
  popupOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.45)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000 },
  popup: { background: "#fff", padding: 24, borderRadius: 12, width: 300, textAlign: "center", boxShadow: "0 12px 24px rgba(0,0,0,0.3)" },
  confirmBtn: { background: "#1a73e8", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" },
  cancelBtn: { background: "#ccc", color: "#333", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" }
};

export default Navbar;
















// import React, { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import { FaChevronDown, FaUser, FaBell, FaSuitcase } from "react-icons/fa";
// import { jwtDecode } from "jwt-decode";

// const Navbar = () => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [scrolled, setScrolled] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [userName, setUserName] = useState("");
//   const [role, setRole] = useState("");   
//   const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

//   const navRef = useRef(null);

//   // Check login status + decode JWT safely
//   useEffect(() => {
//     const checkLogin = () => {
//       const token = localStorage.getItem("token");

//       if (token && token.split(".").length === 3) {
//         try {
//           const decoded = jwtDecode(token);

//           const name =
//             decoded.username ||
//             decoded.name ||
//             decoded.sub ||
//             decoded.email ||
//             "";

//           const roleFromToken = decoded.role || localStorage.getItem("role") || "USER";

//           setRole(roleFromToken);
//           setUserName(name);
//           setIsLoggedIn(true);

//           localStorage.setItem("userName", name);
//           localStorage.setItem("isLoggedIn", "true");
//           localStorage.setItem("role", roleFromToken);
//         } catch (error) {
//           console.log("Invalid JWT Token");
//           setIsLoggedIn(false);
//         }
//       } else {
//         setIsLoggedIn(false);
//       }
//     };

//     checkLogin();
//     window.addEventListener("storage", checkLogin);
//     return () => window.removeEventListener("storage", checkLogin);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("isLoggedIn");
//     localStorage.removeItem("userName");
//     localStorage.removeItem("role"); 
//     setIsLoggedIn(false);
//     setUserName("");
//     setRole("");
//     setShowLogoutConfirm(false);
//   };

//   // ✅ Admin/User toggle for testing
//   const toggleRole = () => {
//     if (role === "ADMIN") {
//       localStorage.setItem("role", "USER");
//       localStorage.setItem("userName", "NormalUser");
//       setRole("USER");
//       setUserName("NormalUser");
//     } else {
//       localStorage.setItem("role", "ADMIN");
//       localStorage.setItem("userName", "AdminUser");
//       setRole("ADMIN");
//       setUserName("AdminUser");
//     }
//   };

//   const menuItems = [
//     {
//       label: "Flights",
//       sub: [
//         { label: "Search Flights", to: "/flightssearch" },
//         { label: "Multi-City Flights", to: "/Multicityflight" },
//         { label: "Offers & Promotions", to: "/offers" },
//       ],
//     },
//     { label: "Manage Booking", to: "/managebooking" },
//     {
//       label: "Support",
//       sub: [
//         { label: "Contact Us", to: "/contact" },
//         { label: "FAQ", to: "/faq" },
//         { label: "Terms & Conditions", to: "/terms" },
//         { label: "About Us", to: "/Aboutus" },
//       ],
//     },
//   ];

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => {
//     document.body.style.background = darkMode ? "#121212" : "#ffffff";
//     document.body.style.color = darkMode ? "#eaeaea" : "#000000";
//   }, [darkMode]);

//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (navRef.current && !navRef.current.contains(e.target)) {
//         setOpenDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const textColor = darkMode ? "#eaeaea" : "#333";
//   const cardBg = darkMode ? "#1e1e1e" : "#ffffff";

//   return (
//     <nav
//       ref={navRef}
//       style={{
//         ...styles.nav,
//         background: cardBg,
//         boxShadow: scrolled ? "0 4px 14px rgba(0,0,0,0.12)" : "none",
//       }}
//     >
//       {/* LOGO */}
//       <Link
//         to="/"
//         style={{
//           ...styles.logo,
//           color: darkMode ? "#90caf9" : "#1a73e8",
//         }}
//       >
//         Sky<span style={styles.logoAccent}>Booker</span>
//       </Link>

//       {/* CENTER MENU */}
//       <div style={styles.centerMenu}>
//         {menuItems.map((item, idx) => (
//           <div
//             key={idx}
//             style={styles.menuItem}
//             onMouseEnter={() => item.sub && setOpenDropdown(idx)}
//           >
//             {item.to ? (
//               <Link style={{ ...styles.menuLink, color: textColor }} to={item.to}>
//                 {item.label}
//               </Link>
//             ) : (
//               <button
//                 type="button"
//                 style={{ ...styles.menuBtn, color: textColor }}
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setOpenDropdown(openDropdown === idx ? null : idx);
//                 }}
//               >
//                 {item.label}
//                 <FaChevronDown
//                   style={{
//                     marginLeft: 6,
//                     transition: "transform 0.3s",
//                     transform: openDropdown === idx ? "rotate(180deg)" : "rotate(0deg)",
//                   }}
//                 />
//               </button>
//             )}

//             {item.sub && openDropdown === idx && (
//               <div style={{ ...styles.dropdown, background: cardBg }}>
//                 {item.sub.map((s, i) => (
//                   <Link
//                     key={i}
//                     to={s.to}
//                     style={{ ...styles.dropdownLink, color: textColor }}
//                     onClick={() => setOpenDropdown(null)}
//                   >
//                     {s.label}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* RIGHT ICONS */}
//       <div style={styles.rightIcons}>
//         <span style={styles.iconBtn} onClick={() => setDarkMode(!darkMode)}>
//           {darkMode ? "🌙" : "☀️"}
//         </span>

//         {/* ✅ ROLE TOGGLE BUTTON */}
//         {isLoggedIn && (
//           <button
//             onClick={toggleRole}
//             style={{
//               ...styles.iconBtn,
//               background: "#e0e0e0",
//               borderRadius: "6px",
//               padding: "4px 8px",
//               fontSize: "13px",
//             }}
//           >
//             Switch Role
//           </button>
//         )}

//         {!isLoggedIn ? (
//           <Link to="/login" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//             <FaUser /> Sign In
//           </Link>
//         ) : (
//           <>
//             <span style={{ ...styles.iconBtn, fontWeight: 600 }}>
//               👤 {userName}
//             </span>

//             {role === "ADMIN" && (
//               <Link
//                 to="/admin"
//                 style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}
//               >
//                 Admin Panel
//               </Link>
//             )}

//             <button
//               onClick={() => setShowLogoutConfirm(true)}
//               style={{ ...styles.iconBtn, background: "none", border: "none", color: textColor }}
//             >
//               Logout
//             </button>
//           </>
//         )}

//         <Link to="/mybookings" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//           <FaSuitcase /> My Trips
//         </Link>

//         <Link to="/pricealerts" style={{ ...styles.iconBtn, textDecoration: "none", color: textColor }}>
//           <FaBell /> Price Alerts
//         </Link>
//       </div>

//       {/* LOGOUT CONFIRM POPUP */}
//       {showLogoutConfirm && (
//         <div style={styles.popupOverlay}>
//           <div style={styles.popup}>
//             <p>Are you sure you want to logout?</p>
//             <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
//               <button onClick={handleLogout} style={styles.confirmBtn}>Yes</button>
//               <button onClick={() => setShowLogoutConfirm(false)} style={styles.cancelBtn}>No</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// const styles = { 
//   nav: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 6%", position: "sticky", top: 0, zIndex: 1000, fontFamily: "'Inter', 'Segoe UI', sans-serif", transition: "all 0.3s ease" },
//   logo: { fontSize: "26px", fontWeight: 700, textDecoration: "none" },
//   logoAccent: { color: "#ff9800" },
//   centerMenu: { display: "flex", gap: "28px" },
//   menuItem: { position: "relative" },
//   menuLink: { textDecoration: "none", fontSize: "15px", fontWeight: 500 },
//   menuBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "15px", fontWeight: 500, display: "flex", alignItems: "center" },
//   dropdown: { position: "absolute", top: "42px", borderRadius: "14px", minWidth: "220px", boxShadow: "0 12px 30px rgba(0,0,0,0.18)", overflow: "hidden" },
//   dropdownLink: { display: "block", padding: "14px 18px", textDecoration: "none", fontSize: "14px" },
//   rightIcons: { display: "flex", alignItems: "center", gap: "18px" },
//   iconBtn: { cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", fontSize: "16px" },
//   popupOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.45)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000 },
//   popup: { background: "#fff", padding: 24, borderRadius: 12, width: 300, textAlign: "center", boxShadow: "0 12px 24px rgba(0,0,0,0.3)" },
//   confirmBtn: { background: "#1a73e8", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" },
//   cancelBtn: { background: "#ccc", color: "#333", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" }
// };

// export default Navbar;