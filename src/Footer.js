// import React from 'react';

// const Footer = () => {
//   return (
//     <footer className="footer">
//       <style>{`
//         .footer {
//           background: #202124;
//           color: white;
//           padding: 60px 8% 30px;
//         }
//         .footer-content {
//           display: grid;
//           grid-template-columns: 2fr 1fr 1fr 1fr;
//           gap: 40px;
//           margin-bottom: 40px;
//         }
//         .footer-logo {
//           font-size: 24px;
//           font-weight: bold;
//           color: #8ab4f8;
//           margin-bottom: 20px;
//         }
//         .footer-col h4 {
//           margin-bottom: 20px;
//           color: white;
//         }
//         .footer-col ul {
//           list-style: none;
//           padding: 0;
//         }
//         .footer-col li {
//           margin-bottom: 10px;
//           color: #bdc1c6;
//           cursor: pointer;
//         }
//         .footer-bottom {
//           border-top: 1px solid #3c4043;
//           padding-top: 20px;
//           text-align: center;
//           color: #9aa0a6;
//           font-size: 14px;
//         }
//       `}</style>
//       <div className="footer-content">
//         <div className="footer-col">
//           <div className="footer-logo">✈️ SkyBooker</div>
//           <p style={{color: '#bdc1c6'}}>Making travel easy and accessible for everyone, everywhere.</p>
//         </div>
//         <div className="footer-col">
//           <h4>Company</h4>
//           <ul>
//             <li>About Us</li>
//             <li>Careers</li>
//             <li>Mobile App</li>
//           </ul>
//         </div>
//         <div className="footer-col">
//           <h4>Support</h4>
//           <ul>
//             <li>Help Center</li>
//             <li>Privacy Policy</li>
//             <li>Terms of Service</li>
//           </ul>
//         </div>
//         <div className="footer-col">
//           <h4>Follow Us</h4>
//           <ul>
//             <li>Twitter</li>
//             <li>Instagram</li>
//             <li>Facebook</li>
//           </ul>
//         </div>
//       </div>
//       <div className="footer-bottom">
//         &copy; 2024 SkyBooker Inc. Final Year Project.
//       </div>
//     </footer>
//   );
// };

// export default Footer;





// import React from 'react';

// const Footer = () => {
//   return (
//     <footer className="footer">
//       <style>{`
//         .footer {
//           background: #202124;
//           color: #ccc;
//           padding: 30px 8% 15px;
//           font-family: 'Arial', sans-serif;
//         }

//         .footer-top {
//           display: flex;
//           justify-content: space-between;
//           flex-wrap: wrap;
//           margin-bottom: 20px;
//         }

//         .footer-logo-col {
//           flex: 2;
//           min-width: 200px;
//           margin-bottom: 15px;
//         }

//         .footer-logo {
//           font-size: 22px;
//           font-weight: bold;
//           color: #8ab4f8;
//           margin-bottom: 10px;
//         }

//         .footer-logo-col p {
//           color: #b0b3b8;
//           font-size: 14px;
//           line-height: 1.4;
//         }

//         .footer-links {
//           display: flex;
//           flex: 3;
//           justify-content: space-between;
//           flex-wrap: wrap;
//           min-width: 200px;
//         }

//         .footer-col {
//           margin-bottom: 15px;
//         }

//         .footer-col h4 {
//           margin-bottom: 10px;
//           color: #fff;
//           font-size: 14px;
//         }

//         .footer-col ul {
//           list-style: none;
//           padding: 0;
//           margin: 0;
//         }

//         .footer-col li {
//           margin-bottom: 6px;
//           color: #b0b3b8;
//           font-size: 13px;
//           cursor: pointer;
//           transition: color 0.2s;
//         }

//         .footer-col li:hover {
//           color: #8ab4f8;
//         }

//         .footer-bottom {
//           border-top: 1px solid #333;
//           padding-top: 12px;
//           text-align: center;
//           color: #888;
//           font-size: 12px;
//         }

//         /* Responsive adjustments */
//         @media (max-width: 768px) {
//           .footer-top {
//             flex-direction: column;
//             gap: 20px;
//           }
//           .footer-links {
//             flex-direction: column;
//             gap: 15px;
//           }
//         }

//         @media (max-width: 480px) {
//           .footer-logo-col {
//             text-align: center;
//           }
//           .footer-links {
//             text-align: center;
//           }
//           .footer-col li {
//             display: inline-block;
//             margin: 0 8px 5px 0;
//           }
//         }
//       `}</style>

//       <div className="footer-top">
//         <div className="footer-logo-col">
//           <div className="footer-logo">✈️ SkyBooker</div>
//           <p>Making travel simple, fast, and accessible for everyone, everywhere.</p>
//         </div>

//         <div className="footer-links">
//           <div className="footer-col">
//             <h4>Company</h4>
//             <ul>
//               <li>About Us</li>
//               <li>Careers</li>
//               <li>Mobile App</li>
//             </ul>
//           </div>

//           <div className="footer-col">
//             <h4>Support</h4>
//             <ul>
//               <li>Help Center</li>
//               <li>Privacy Policy</li>
//               <li>Terms of Service</li>
//             </ul>
//           </div>

//           <div className="footer-col">
//             <h4>Follow Us</h4>
//             <ul>
//               <li>Twitter</li>
//               <li>Instagram</li>
//               <li>Facebook</li>
//             </ul>
//           </div>
//         </div>
//       </div>

//       <div className="footer-bottom">
//         &copy; 2024 SkyBooker Inc. Final Year Project.
//       </div>
//     </footer>
//   );
// };

// export default Footer;




//    import React from "react";
// // Accessible inline SVG icons
// const icons = {
//   facebook: (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       fill="currentColor"
//       viewBox="0 0 24 24"
//       role="img"
//       aria-label="Facebook"
//     >
//       <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 24H12.82v-9.294H9.692V11.01h3.128V8.413c0-3.1 1.893-4.788 4.658-4.788 1.325 0 2.463.099 2.795.144v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.762v2.31h3.587l-.467 3.696h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.326V1.326C24 .593 23.407 0 22.675 0z" />
//     </svg>
//   ),
//   twitter: (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       fill="currentColor"
//       viewBox="0 0 24 24"
//       role="img"
//       aria-label="Twitter"
//     >
//       <path d="M24 4.557a9.83 9.83 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724c-.951.564-2.005.974-3.127 1.195a4.918 4.918 0 0 0-8.38 4.482c-4.086-.205-7.713-2.162-10.141-5.144a4.822 4.822 0 0 0-.666 2.475c0 1.708.869 3.216 2.188 4.099a4.904 4.904 0 0 1-2.228-.616c-.054 1.996 1.404 3.872 3.446 4.29a4.935 4.935 0 0 1-2.224.084c.626 1.956 2.444 3.379 4.6 3.418A9.867 9.867 0 0 1 0 19.54a13.933 13.933 0 0 0 7.548 2.212c9.056 0 14.01-7.514 14.01-14.01 0-.213-.005-.425-.014-.636A10.012 10.012 0 0 0 24 4.557z" />
//     </svg>
//   ),
//   instagram: (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       fill="currentColor"
//       viewBox="0 0 24 24"
//       role="img"
//       aria-label="Instagram"
//     >
//       <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.34 3.608 1.314.974.975 1.252 2.242 1.314 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.34 2.633-1.314 3.608-.975.974-2.242 1.252-3.608 1.314-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.34-3.608-1.314-.974-.975-1.252-2.242-1.314-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.34-2.633 1.314-3.608C4.517 2.573 5.784 2.295 7.15 2.233 8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.775.13 4.673.393 3.68 1.386 2.687 2.379 2.424 3.481 2.366 4.758 2.307 6.038 2.294 6.447 2.294 12s.013 5.962.072 7.242c.058 1.277.321 2.379 1.314 3.372.993.993 2.095 1.256 3.372 1.314 1.28.059 1.689.072 7.242.072s5.962-.013 7.242-.072c1.277-.058 2.379-.321 3.372-1.314.993-.993 1.256-2.095 1.314-3.372.059-1.28.072-1.689.072-7.242s-.013-5.962-.072-7.242c-.058-1.277-.321-2.379-1.314-3.372-.993-.993-2.095-1.256-3.372-1.314C17.962.013 17.553 0 12 0zM12 5.838A6.162 6.162 0 1 0 18.162 12 6.162 6.162 0 0 0 12 5.838zm0 10.162A3.999 3.999 0 1 1 16 12a3.999 3.999 0 0 1-4 4zm6.406-11.845a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z" />
//     </svg>
//   ),
//   youtube: (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       fill="currentColor"
//       viewBox="0 0 24 24"
//       role="img"
//       aria-label="YouTube"
//     >
//       <path d="M23.498 6.186a2.998 2.998 0 0 0-2.116-2.118C19.379 3.6 12 3.6 12 3.6s-7.379 0-9.382.468a2.998 2.998 0 0 0-2.116 2.118C0 8.189 0 12 0 12s0 3.811.502 5.814a2.998 2.998 0 0 0 2.116 2.118c2.003.468 9.382.468 9.382.468s7.379 0 9.382-.468a2.998 2.998 0 0 0 2.116-2.118C24 15.811 24 12 24 12s0-3.811-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
//     </svg>
//   ),
//   tiktok: (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       fill="currentColor"
//       viewBox="0 0 24 24"
//       role="img"
//       aria-label="TikTok"
//     >
//       <path d="M12 2.04c.53 0 1.03.19 1.41.49v6.91c-.38-.03-.75-.08-1.12-.14a5.1 5.1 0 0 1-4.27-4.3C8.33 2.12 10.06 2.04 12 2.04zm0 1.5c-2.21 0-4 1.79-4 4 0 2.21 1.79 4 4 4 2.21 0 4-1.79 4-4V3.54a4.006 4.006 0 0 1-4-4v4.0z" />
//     </svg>
//   ),
// };

// const Footer = () => {
//   return (
//     <footer className="footer">
//       {/* Newsletter */}
//       <div className="newsletter">
//         <h2>JOIN THE STORY!</h2>
//         <p>
//           Sign up to stay up-to-date with our latest flights, deals, and travel offers. You can
//           opt-out anytime. Learn more in our{" "}
//           <a href="/privacy" className="footer-link">
//             Privacy Policy
//           </a>
//           .
//         </p>
//         <form className="newsletter-form">
//           <input type="email" placeholder="Enter your email" aria-label="Email" />
//           <button type="submit">SIGN UP →</button>
//         </form>
//       </div>

//       <hr />

//       {/* Links */}
//      <footer className="footer">
//       <div className="footer-content">
//         <div>
//           <h4>Quick Links</h4>
//           <Link to="/">Home</Link>
//           <Link to="/search-flights">Search Flights</Link>
//           <Link to="/my-bookings">My Bookings</Link>
//           <Link to="/offers">Special Offers</Link>
//           <Link to="/destinations">Destinations</Link>
//           <Link to="/blog">Travel Blog</Link>
//           <Link to="/about">About Us</Link>
//           <Link to="/sitemap">Sitemap</Link>
//         </div>

//         <div>
//           <h4>Support</h4>
//           <Link to="/faq">FAQ</Link>
//           <Link to="/contact">Contact Us</Link>
//           <Link to="/terms">Terms & Conditions</Link>
//           <Link to="/privacy">Privacy Policy</Link>
//           <Link to="/help">Help Center</Link>
//           <Link to="/feedback">Give Feedback</Link>
//         </div>
//       </div>
//     </footer>

//       <hr />

//       {/* Bottom Section */}
//       <div className="footer-bottom">
//         <div className="social-media">
//           <span>Follow us:</span>
//           <a href="#">{icons.facebook}</a>
//           <a href="#">{icons.twitter}</a>
//           <a href="#">{icons.instagram}</a>
//           <a href="#">{icons.youtube}</a>
//           <a href="#">{icons.tiktok}</a>
//         </div>

//         <div className="app-download">
//           <span>Download the App:</span>
//           <a href="#" aria-label="Apple App Store">
//             <img
//               src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
//               alt="Download on the App Store"
//             />
//           </a>
//           <a href="#" aria-label="Google Play Store">
//             <img
//               src="https://play.google.com/intl/en_us/badges/images/generic/en_badge_web_generic.png"
//               alt="Get it on Google Play"
//             />
//           </a>
//         </div>

//         <div className="chat-help">
//           <span>Need Help?</span>
//           <button>Chat with us 💬</button>
//         </div>

//         <div className="logo">
//           <img
//             src="https://via.placeholder.com/150x50?text=Company+Logo"
//             alt="Company Logo"
//           />
//         </div>
//       </div>

//       <style>{`
//         .footer { background: #6c7a89; color: #fff; padding: 40px 8%; font-family: Arial, sans-serif; }
//         .newsletter h2 { font-size: 1.6rem; margin-bottom: 10px; font-weight: bold; }
//         .newsletter p { font-size: 0.9rem; margin-bottom: 10px; }
//         .footer-link { color: #d1e0e0; text-decoration: underline; }
//         .newsletter-form { display: flex; margin-top: 10px; max-width: 400px; }
//         .newsletter-form input { flex: 1; padding: 10px; border: none; border-radius: 3px 0 0 3px; font-size: 0.9rem; }
//         .newsletter-form button { padding: 10px 15px; background: #f0a500; border: none; color: #000; font-weight: bold; cursor: pointer; border-radius: 0 3px 3px 0; transition: background 0.3s; }
//         .newsletter-form button:hover { background: #d18f00; }
//         hr { border: 0.5px solid #8c9ba5; margin: 25px 0; }
//         .footer-links { display: flex; gap: 50px; flex-wrap: wrap; }
//         .links-column h4 { font-size: 1rem; margin-bottom: 12px; }
//         .links-column ul { list-style: none; padding: 0; }
//         .links-column ul li { font-size: 0.85rem; margin-bottom: 6px; cursor: pointer; transition: color 0.2s; }
//         .links-column ul li a { color: #fff; text-decoration: none; }
//         .links-column ul li a:hover { color: #f0a500; }
//         .footer-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin-top: 25px; }
//         .social-media span, .app-download span, .chat-help span { margin-right: 10px; font-weight: bold; }
//         .social-media a { margin-right: 10px; color: #fff; transition: color 0.3s; }
//         .social-media a:hover { color: #f0a500; }
//         .app-download a img { height: 35px; margin-right: 10px; }
//         .chat-help button { background: #f0a500; border: none; padding: 6px 12px; cursor: pointer; border-radius: 3px; font-weight: bold; transition: background 0.3s; }
//         .chat-help button:hover { background: #d18f00; }
//         .logo img { max-height: 50px; }

//         @media (max-width: 768px) {
//           .footer-links { flex-direction: column; }
//           .footer-bottom { flex-direction: column; align-items: flex-start; }
//         }
//       `}</style>
//     </footer>
//   );
// };

// export default Footer;















// import React from "react";
// import { Link, useNavigate } from "react-router-dom";

// const Footer = () => {
//   const navigate = useNavigate();

//   const handleSearchScroll = () => {
//     navigate("/");
//     setTimeout(() => {
//       const section = document.getElementById("flight-search");
//       section?.scrollIntoView({ behavior: "smooth" });
//     }, 100);
//   };

//   return (
//     <footer className="footer">

//       {/* Newsletter (Compact) */}
//       <div className="newsletter">
//         <h3>Get flight deals in your inbox ✈️</h3>
//         <form className="newsletter-form">
//           <input type="email" placeholder="Email address" />
//           <button>Subscribe</button>
//         </form>
//       </div>

//       {/* Links */}
//       <div className="footer-content">
//         <div>
//           <h4>Quick Links</h4>
//           <Link to="/">Home</Link>
//           <span className="footer-link" onClick={handleSearchScroll}>
//             Search Flights
//           </span>
//           <Link to="/my-bookings">My Bookings</Link>
//           <Link to="/offers">Offers</Link>
//           <Link to="/destinations">Destinations</Link>
//         </div>

//         <div>
//           <h4>Support</h4>
//           <Link to="/faq">FAQ</Link>
//           <Link to="/contact">Contact</Link>
//           <Link to="/terms">Terms</Link>
//           <Link to="/privacy">Privacy</Link>
//         </div>
//       </div>

//       {/* Bottom */}
//       <div className="footer-bottom">
//         <span>© 2026 FlyEase. All rights reserved.</span>
//         <button className="chat-btn">Help 💬</button>
//       </div>

//       {/* CSS */}
//       <style>{`
//         .footer {
//           background: #1f2933;
//           color: #e5e7eb;
//           padding: 30px 8%;
//           font-family: 'Segoe UI', sans-serif;
//         }

//         .newsletter {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 25px;
//           flex-wrap: wrap;
//           gap: 15px;
//         }

//         .newsletter h3 {
//           font-size: 1.1rem;
//           font-weight: 500;
//         }

//         .newsletter-form {
//           display: flex;
//         }

//         .newsletter-form input {
//           padding: 8px 10px;
//           border: none;
//           outline: none;
//           font-size: 0.9rem;
//         }

//         .newsletter-form button {
//           background: #fbbf24;
//           border: none;
//           padding: 8px 14px;
//           font-weight: 600;
//           cursor: pointer;
//         }

//         .footer-content {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
//           gap: 30px;
//           margin-bottom: 20px;
//         }

//         .footer-content h4 {
//           font-size: 0.95rem;
//           margin-bottom: 8px;
//         }

//         .footer-content a,
//         .footer-link {
//           display: block;
//           font-size: 0.85rem;
//           color: #9ca3af;
//           margin-bottom: 6px;
//           text-decoration: none;
//           cursor: pointer;
//         }

//         .footer-content a:hover,
//         .footer-link:hover {
//           color: #fbbf24;
//         }

//         .footer-bottom {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           font-size: 0.8rem;
//           border-top: 1px solid #374151;
//           padding-top: 15px;
//         }

//         .chat-btn {
//           background: transparent;
//           border: 1px solid #fbbf24;
//           color: #fbbf24;
//           padding: 5px 12px;
//           cursor: pointer;
//           border-radius: 20px;
//           font-size: 0.8rem;
//         }

//         .chat-btn:hover {
//           background: #fbbf24;
//           color: #000;
//         }

//         @media (max-width: 768px) {
//           .newsletter {
//             flex-direction: column;
//             align-items: flex-start;
//           }

//           .footer-bottom {
//             flex-direction: column;
//             gap: 10px;
//           }
//         }
//       `}</style>

//     </footer>
//   );
// };

// export default Footer;





import React from "react";
import { Link, useNavigate } from "react-router-dom";


const Footer = () => {
  const navigate = useNavigate();

  const handleSearchScroll = () => {
    navigate("/flightssearch");
    setTimeout(() => {
      const section = document.getElementById("flight-search");
      section?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <footer className="footer">

      {/* Top Search Bar */}
      <div className="footer-search">
        <h3>Search Flights Faster ✈️</h3>
        <div className="search-box">
          <input type="text" placeholder="Search destination or flight..." />
          <button onClick={handleSearchScroll}>Search</button>
        </div>
      </div>

      {/* Newsletter */}
      <div className="newsletter">
        <h3>Get exclusive flight deals in your inbox</h3>
        <form className="newsletter-form">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </form>
      </div>

      {/* Main Content */}
      <div className="footer-content">
        <div>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <span className="footer-link" onClick={handleSearchScroll}>
            Search Flights
          </span>
          <Link to="/my-bookings">My Bookings</Link>
          <Link to="/offers">Offers</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/AboutUs">About us</Link>
        </div>

        <div>
          <h4>Support</h4>
          <Link to="/faq">FAQ</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy</Link>
        </div>

        <div>
          <h4>Contact</h4>
          <p>📧 support@SkyBooker.com</p>
          <p>📞 +91 98765 43210</p>
          <p>🌍 24/7 Customer Support</p>
        </div>

        <div>
          <h4>Follow Us</h4>
          <div className="socials">
            <span>🌐</span>
            <span>📘</span>
            <span>📸</span>
            <span>🐦</span>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <span>© 2026 SkyBooker. All rights reserved.</span>
        <button className="chat-btn">Live Help 💬</button>
      </div>

      {/* CSS */}
      <style>{`
        .footer {
          background: linear-gradient(135deg, #0f172a, #020617);
          color: #e5e7eb;
          padding: 40px 8%;
          font-family: 'Segoe UI', sans-serif;
        }

        /* Search */
        .footer-search {
          background: rgba(255,255,255,0.05);
          padding: 20px;
          border-radius: 16px;
          margin-bottom: 30px;
        }

        .footer-search h3 {
          margin-bottom: 12px;
          font-size: 1.1rem;
        }

        .search-box {
          display: flex;
          gap: 10px;
        }

        .search-box input {
          flex: 1;
          padding: 10px 14px;
          border-radius: 30px;
          border: none;
          outline: none;
        }

        .search-box button {
          background: #fbbf24;
          border: none;
          padding: 10px 22px;
          border-radius: 30px;
          font-weight: 600;
          cursor: pointer;
        }

        /* Newsletter */
        .newsletter {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 35px;
          flex-wrap: wrap;
        }

        .newsletter h3 {
          font-size: 1rem;
          font-weight: 500;
        }

        .newsletter-form {
          display: flex;
          background: #111827;
          border-radius: 30px;
          overflow: hidden;
        }

        .newsletter-form input {
          padding: 10px 14px;
          border: none;
          outline: none;
          background: transparent;
          color: #fff;
        }

        .newsletter-form button {
          background: #fbbf24;
          border: none;
          padding: 10px 18px;
          font-weight: 600;
          cursor: pointer;
        }

        /* Content */
        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 30px;
          margin-bottom: 25px;
        }

        .footer-content h4 {
          font-size: 0.95rem;
          margin-bottom: 10px;
        }

        .footer-content a,
        .footer-link,
        .footer-content p {
          display: block;
          font-size: 0.85rem;
          color: #9ca3af;
          margin-bottom: 7px;
          text-decoration: none;
          cursor: pointer;
        }

        .footer-content a:hover,
        .footer-link:hover {
          color: #fbbf24;
        }

        .socials span {
          font-size: 1.2rem;
          margin-right: 10px;
          cursor: pointer;
        }

        /* Bottom */
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8rem;
          border-top: 1px solid #1f2937;
          padding-top: 15px;
        }

        .chat-btn {
          background: transparent;
          border: 1px solid #fbbf24;
          color: #fbbf24;
          padding: 6px 16px;
          cursor: pointer;
          border-radius: 20px;
        }

        .chat-btn:hover {
          background: #fbbf24;
          color: #000;
        }

        @media (max-width: 768px) {
          .footer-bottom {
            flex-direction: column;
            gap: 10px;
          }
        }
      `}</style>

    </footer>
  );
};

export default Footer;









