// import React from "react";
// import FlightSearch from "./FlightSearch";

// const Hero = () => {
//   const styles = {
//     hero: {
//       height: "85vh",
//       minHeight: "500px",
//       width: "100%",
//       position: "relative",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       padding: "0 20px",
//       boxSizing: "border-box",
//       color: "#fff",
//       backgroundImage:
//         "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.35)), url('https://png.pngtree.com/thumb_back/fh260/background/20250323/pngtree-jet-aircraft-is-maneuvering-for-landing-in-a-spectacular-sunset-photo-photo-image_68901722.webp')",
//       backgroundSize: "cover",
//       backgroundPosition: "center",
//       backgroundRepeat: "no-repeat",
//       isolation: "isolate",
//       zIndex: 2,
//     },

//     content: {
//       maxWidth: "1000px",
//       textAlign: "center",
//       zIndex: 3,
//       paddingBottom: "120px", // space for search bar overlap
//     },

//     badge: {
//       display: "inline-block",
//       padding: "8px 18px",
//       borderRadius: "999px",
//       background: "rgba(255,255,255,0.15)",
//       backdropFilter: "blur(6px)",
//       fontSize: "0.9rem",
//       marginBottom: "20px",
//     },

//     title: {
//       fontSize: "clamp(2.5rem, 5vw, 3.8rem)",
//       fontWeight: "800",
//       lineHeight: "1.15",
//       marginBottom: "20px",
//     },

//     subtitle: {
//       fontSize: "1.15rem",
//       maxWidth: "700px",
//       margin: "0 auto",
//       opacity: 0.95,
//     },

//     flightSearchWrapper: {
//       position: "absolute",
//       left: "50%",
//       bottom: "-70px", // 👈 half outside hero
//       transform: "translateX(-50%)",
//       width: "90%",
//       maxWidth: "1200px",
//       background: "#fff",
//       borderRadius: "16px",
//       padding: "22px",
//       boxShadow: "0 25px 70px rgba(0,0,0,0.25)",
//       zIndex: 5,
//     },
//   };

//   return (
//     <>
//       <header style={styles.hero}>
//         <div style={styles.content}>
//           <span style={styles.badge}>✈️ Trusted by 1M+ Travelers</span>

//           <h1 style={styles.title}>
//             Fly Beyond <br /> Expectations
//           </h1>

//           <p style={styles.subtitle}>
//             Book smarter, travel farther. Discover seamless flights,
//             transparent pricing, and unforgettable journeys.
//           </p>
//         </div>

//         {/* 🔥 Flight Search half-in / half-out */}
//         <div style={styles.flightSearchWrapper}>
//           <FlightSearch />
//         </div>
//       </header>

//       {/* Spacer so next section doesn't overlap */}
//       <div style={{ height: "90px" }}></div>
//     </>
//   );
// };

// export default Hero;











import React from "react";
import FlightSearch from "./FlightSearch";

const Hero = () => {
  const styles = {
    hero: {
      height: "85vh",
      minHeight: "500px",
      width: "100%",
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "0 20px",
      boxSizing: "border-box",
      color: "#fff",
      backgroundImage:
        "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.35)), url('https://png.pngtree.com/thumb_back/fh260/background/20250323/pngtree-jet-aircraft-is-maneuvering-for-landing-in-a-spectacular-sunset-photo-photo-image_68901722.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      isolation: "isolate",
      zIndex: 2,
    },

    content: {
      maxWidth: "1000px",
      textAlign: "center",
      zIndex: 3,
      paddingBottom: "120px", // space for search bar overlap
      animation: "fadeSlideUp 1s ease-out forwards",
    },

    badge: {
      display: "inline-block",
      padding: "8px 18px",
      borderRadius: "999px",
      background: "rgba(255,255,255,0.15)",
      backdropFilter: "blur(6px)",
      fontSize: "0.9rem",
      marginBottom: "20px",
    },

    title: {
      fontSize: "clamp(2.5rem, 5vw, 3.8rem)",
      fontWeight: "800",
      lineHeight: "1.15",
      marginBottom: "20px",
      opacity: 0,
      transform: "translateY(20px)",
      animation: "fadeSlideUp 1s ease-out 0.3s forwards", // delay 0.3s
    },

    subtitle: {
      fontSize: "1.15rem",
      maxWidth: "700px",
      margin: "0 auto",
      opacity: 0,
      transform: "translateY(20px)",
      animation: "fadeSlideUp 1s ease-out 0.6s forwards", // delay 0.6s
    },

    flightSearchWrapper: {
      position: "absolute",
      left: "50%",
      bottom: "-70px", // 👈 half outside hero
      transform: "translateX(-50%)",
      width: "90%",
      maxWidth: "1200px",
      background: "#fff",
      borderRadius: "16px",
      padding: "22px",
      boxShadow: "0 25px 70px rgba(0,0,0,0.25)",
      zIndex: 5,
    },
  };

  return (
    <>
      <header style={styles.hero}>
        <style>
          {`
            @keyframes fadeSlideUp {
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}
        </style>

        <div style={styles.content}>
          <span style={styles.badge}>✈️ Trusted by 1M+ Travelers</span>

          <h1 style={styles.title}>
            Fly Beyond <br /> Expectations
          </h1>

          <p style={styles.subtitle}>
            Book smarter, travel farther. Discover seamless flights,
            transparent pricing, and unforgettable journeys.
          </p>
        </div>

        {/* 🔥 Flight Search half-in / half-out */}
        <div style={styles.flightSearchWrapper}>
          <FlightSearch />
        </div>
      </header>

      {/* Spacer so next section doesn't overlap */}
      <div style={{ height: "90px" }}></div>
    </>
  );
};

export default Hero;
