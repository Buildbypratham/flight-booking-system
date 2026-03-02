// const AboutUs = () => {
//   return (
//     <div className="page">
//       <h1>About Us</h1>
//       <p>
//         We are a trusted flight booking platform providing seamless travel
//         experiences worldwide.
//       </p>
//     </div>
//   );
// };

// export default AboutUs;






// const AboutUs = () => {
//   return (
//     <div className="about-page">

//       {/* Hero */}
//       <section className="about-hero">
//         <h1>About Sky Booker  ✈️</h1>
//         <p>
//           Making air travel simple, affordable, and accessible for everyone,
//           everywhere.
//         </p>
//       </section>

//       {/* Who We Are */}
//       <section className="about-section">
//         <h2>Who We Are</h2>
//         <p>
//           FlyEase is a modern flight booking platform designed to transform how
//           people discover, compare, and book flights. From budget trips to
//           luxury journeys, we help millions of travelers plan smarter and travel
//           better.
//         </p>
//         <p>
//           Built with cutting-edge technology and a customer-first mindset,
//           FlyEase connects you with airlines worldwide, offering transparent
//           pricing, real-time availability, and seamless booking experiences.
//         </p>
//       </section>

//       {/* Mission & Vision */}
//       <section className="about-grid">
//         <div className="about-card">
//           <h3>🎯 Our Mission</h3>
//           <p>
//             To simplify flight booking by delivering fast, reliable, and
//             user-friendly travel solutions that save time and money.
//           </p>
//         </div>
//         <div className="about-card">
//           <h3>🌍 Our Vision</h3>
//           <p>
//             To become the world’s most trusted digital travel companion, helping
//             people explore the globe without stress or confusion.
//           </p>
//         </div>
//       </section>

//       {/* Why Choose Us */}
//       <section className="about-section">
//         <h2>Why Choose FlyEase?</h2>
//         <div className="features">
//           <div className="feature">✈️ Real-time flight search & booking</div>
//           <div className="feature">💰 Best price & exclusive deals</div>
//           <div className="feature">🔒 Secure & trusted payments</div>
//           <div className="feature">📱 Mobile-first & responsive design</div>
//           <div className="feature">🕒 24/7 customer support</div>
//           <div className="feature">🌐 Global airline partnerships</div>
//         </div>
//       </section>

//       {/* Stats */}
//       <section className="stats">
//         <div>
//           <h3>10M+</h3>
//           <p>Happy Travelers</p>
//         </div>
//         <div>
//           <h3>500+</h3>
//           <p>Airline Partners</p>
//         </div>
//         <div>
//           <h3>120+</h3>
//           <p>Countries Covered</p>
//         </div>
//         <div>
//           <h3>99.9%</h3>
//           <p>Booking Success Rate</p>
//         </div>
//       </section>

//       {/* Team */}
//       <section className="about-section">
//         <h2>Our Team</h2>
//         <p>
//           FlyEase is powered by passionate engineers, designers, travel experts,
//           and customer support professionals who work tirelessly to ensure your
//           journey begins smoothly.
//         </p>
//         <p>
//           We believe technology should simplify life — not complicate it — and
//           that belief drives everything we build.
//         </p>
//       </section>

//       {/* Customer Promise */}
//       <section className="promise">
//         <h2>Our Promise to You</h2>
//         <ul>
//           <li>✔ Transparent pricing with no hidden charges</li>
//           <li>✔ Secure bookings & data protection</li>
//           <li>✔ Honest recommendations</li>
//           <li>✔ Reliable customer support anytime</li>
//         </ul>
//       </section>

//       {/* CTA */}
//       <section className="about-cta">
//         <h2>Your Journey Starts Here</h2>
//         <p>Discover destinations, compare flights, and book with confidence.</p>
//         <button>Search Flights</button>
//       </section>

//       {/* CSS */}
//       <style>{`
//         .about-page {
//           font-family: 'Segoe UI', sans-serif;
//           color: #111827;
//         }

//         .about-hero {
//           background: linear-gradient(135deg, #2563eb, #1e40af);
//           color: #fff;
//           padding: 80px 10%;
//           text-align: center;
//         }

//         .about-hero h1 {
//           font-size: 3rem;
//           margin-bottom: 10px;
//         }

//         .about-hero p {
//           font-size: 1.1rem;
//           opacity: 0.95;
//         }

//         .about-section {
//           padding: 60px 10%;
//         }

//         .about-section h2 {
//           font-size: 2rem;
//           margin-bottom: 15px;
//         }

//         .about-section p {
//           max-width: 900px;
//           line-height: 1.7;
//           color: #374151;
//           margin-bottom: 12px;
//         }

//         .about-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//           gap: 25px;
//           padding: 0 10% 60px;
//         }

//         .about-card {
//           background: #f9fafb;
//           padding: 30px;
//           border-radius: 18px;
//           box-shadow: 0 10px 25px rgba(0,0,0,0.05);
//         }

//         .about-card h3 {
//           margin-bottom: 10px;
//         }

//         .features {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
//           gap: 15px;
//           margin-top: 25px;
//         }

//         .feature {
//           background: #eef2ff;
//           padding: 14px 18px;
//           border-radius: 12px;
//           font-size: 0.95rem;
//         }

//         .stats {
//           background: #020617;
//           color: #fff;
//           padding: 50px 10%;
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
//           text-align: center;
//         }

//         .stats h3 {
//           font-size: 2rem;
//           color: #fbbf24;
//         }

//         .stats p {
//           font-size: 0.9rem;
//           opacity: 0.9;
//         }

//         .promise {
//           padding: 60px 10%;
//           background: #f9fafb;
//         }

//         .promise ul {
//           margin-top: 20px;
//           list-style: none;
//           padding: 0;
//         }

//         .promise li {
//           margin-bottom: 10px;
//           font-size: 0.95rem;
//         }

//         .about-cta {
//           background: linear-gradient(135deg, #0f172a, #020617);
//           color: #fff;
//           padding: 70px 10%;
//           text-align: center;
//         }

//         .about-cta h2 {
//           font-size: 2rem;
//           margin-bottom: 10px;
//         }

//         .about-cta button {
//           margin-top: 20px;
//           background: #fbbf24;
//           border: none;
//           padding: 12px 28px;
//           border-radius: 30px;
//           font-size: 1rem;
//           font-weight: 600;
//           cursor: pointer;
//         }

//         .about-cta button:hover {
//           background: #facc15;
//         }

//         @media (max-width: 768px) {
//           .about-hero h1 {
//             font-size: 2.2rem;
//           }
//         }
//       `}</style>

//     </div>
//   );
// };

// export default AboutUs;













import { useNavigate } from "react-router-dom";

const AboutUs = () => {
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate("/flightssearch");
    setTimeout(() => {
      const section = document.getElementById("flight-search");
      section?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="about-page">

      {/* Back Button */}
<button
  onClick={() => navigate(-1)}
  style={{
    marginTop:20,
    marginBottom: 30,
      marginLeft: 20,
    padding: "10px 18px",
    borderRadius: 14,
    border: "1px solid rgba(11,94,215,0.15)",
    background: "linear-gradient(135deg, #0b5ed7, #1e88e5)",
    color: "white",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    fontWeight: 500,
    boxShadow: "0 6px 16px rgba(11,94,215,0.35)",
    transition: "all 0.25s ease"
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.boxShadow = "0 10px 26px rgba(11,94,215,0.45)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.boxShadow = "0 6px 16px rgba(11,94,215,0.35)";
  }}
>
  <span
    style={{
      display: "inline-block",
      transition: "transform 0.25s ease"
    }}
    className="back-arrow"
  >
    ←
  </span>
  Back
</button>


      {/* Hero */}
      <section className="about-hero">
        <div className="hero-overlay">
          <h1>About Sky Booker  ✈️</h1>
          <p>
            Making air travel simple, affordable, and accessible for everyone,
            everywhere.
          </p>
        </div>
      </section>


      

      {/* Who We Are */}
      <section className="about-section">
        <h2>Who We Are</h2>
        <p>
          Sky Booker  is a modern flight booking platform designed to transform how
          people discover, compare, and book flights. From budget trips to
          luxury journeys, we help millions of travelers plan smarter and travel
          better.
        </p>
        <p>
          Built with cutting-edge technology and a customer-first mindset,
          Sky Booker  connects you with airlines worldwide, offering transparent
          pricing, real-time availability, and seamless booking experiences.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="about-grid">
        <div className="about-card">
          <h3>🎯 Our Mission</h3>
          <p>
            To simplify flight booking by delivering fast, reliable, and
            user-friendly travel solutions that save time and money.
          </p>
        </div>
        <div className="about-card">
          <h3>🌍 Our Vision</h3>
          <p>
            To become the world’s most trusted digital travel companion, helping
            people explore the globe without stress or confusion.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-section">
        <h2>Why Choose Sky Booker ?</h2>
        <div className="features">
          <div className="feature">✈️ Real-time flight search & booking</div>
          <div className="feature">💰 Best price & exclusive deals</div>
          <div className="feature">🔒 Secure & trusted payments</div>
          <div className="feature">📱 Mobile-first & responsive design</div>
          <div className="feature">🕒 24/7 customer support</div>
          <div className="feature">🌐 Global airline partnerships</div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Your Journey Starts Here</h2>
        <p>Discover destinations, compare flights, and book with confidence.</p>
        <button onClick={handleSearch}>Search Flights</button>
      </section>

      {/* CSS */}
      <style>{`
        .about-page {
          font-family: 'Segoe UI', sans-serif;
          color: #111827;
        }

        /* HERO WITH IMAGE */
        .about-hero {
          height: 85vh;
          background-image: url("https://images.unsplash.com/photo-1529070538774-1843cb3265df");
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-overlay {
          background: rgba(2, 6, 23, 0.65);
          padding: 80px 10%;
          text-align: center;
          color: #fff;
          width: 100%;
        }

        .about-hero h1 {
          font-size: 3.2rem;
          margin-bottom: 12px;
        }

        .about-hero p {
          font-size: 1.15rem;
          opacity: 0.95;
        }

        .about-section {
          padding: 60px 10%;
        }

        .about-section h2 {
          font-size: 2rem;
          margin-bottom: 15px;
        }

        .about-section p {
          max-width: 900px;
          line-height: 1.7;
          color: #374151;
          margin-bottom: 12px;
        }

        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 25px;
          padding: 0 10% 60px;
        }

        .about-card {
          background: #f9fafb;
          padding: 30px;
          border-radius: 18px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
        }

        .features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 15px;
          margin-top: 25px;
        }

        .feature {
          background: #eef2ff;
          padding: 14px 18px;
          border-radius: 12px;
          font-size: 0.95rem;
        }

        .about-cta {
          background: linear-gradient(135deg, #0f172a, #020617);
          color: #fff;
          padding: 70px 10%;
          text-align: center;
        }

        .about-cta h2 {
          font-size: 2rem;
          margin-bottom: 10px;
        }

        .about-cta button {
          margin-top: 20px;
          background: #fbbf24;
          border: none;
          padding: 12px 28px;
          border-radius: 30px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
        }

        .about-cta button:hover {
          background: #facc15;
        }

        @media (max-width: 768px) {
          .about-hero h1 {
            font-size: 2.2rem;
          }
        }
      `}</style>

    </div>
  );
};

export default AboutUs;
