// import React from 'react';
// import Navbar from './Navbar';
// import Destinations from './Destinations';
// import Features from './TopReasons';


// const Home = () => {
//   return (
//     <div>
//       <Navbar />
//       <header style={styles.hero}>
//         <div style={styles.heroText}>
//           <h1 style={styles.title}>Where to next?</h1>
//           <p style={styles.subtitle}>Book world-class flights with zero hidden fees.</p>
//         </div>
//       </header>

//       <div style={styles.searchBox}>
//         <div style={styles.grid}>
//           <div style={styles.inputWrap}><label style={styles.label}>From</label><input style={styles.input} placeholder="New York" /></div>
//           <div style={styles.inputWrap}><label style={styles.label}>To</label><input style={styles.input} placeholder="London" /></div>
//           <div style={styles.inputWrap}><label style={styles.label}>Date</label><input style={styles.input} type="date" /></div>
//           <button style={styles.btn} onClick={() => window.location.href='/results'}>Search Flights</button>
//         </div>
//       </div>

//       <Features />
//       <div style={{padding: '60px 0'}}><Destinations /></div>
//     </div>
    
//   );
// };

// const styles = {
//   hero: {
//     height: '500px', background: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?q=80&w=1920) center/cover',
//     display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
//   },
//   heroText: { textAlign: 'center' },
//   title: { fontSize: '64px', fontWeight: '800', margin: 0, letterSpacing: '-2px' },
//   subtitle: { fontSize: '20px', opacity: 0.9 },
//   searchBox: {
//     maxWidth: '1100px', margin: '-60px auto 40px', background: 'white',
//     padding: '40px', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
//   },
//   grid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '20px' },
//   inputWrap: { display: 'flex', flexDirection: 'column', gap: '8px' },
//   label: { fontSize: '12px', fontWeight: '800', color: '#5f6368', textTransform: 'uppercase' },
//   input: { padding: '15px', border: '1px solid #e0e0e0', borderRadius: '12px', fontSize: '16px' },
//   btn: { background: '#1a73e8', color: 'white', border: 'none', padding: '0 40px', borderRadius: '12px', fontWeight: '700', cursor: 'pointer', alignSelf: 'flex-end', height: '52px' }
// };

// export default Home;




// import React from 'react';
// import Navbar from './Navbar';
// import FlightSearch from './FlightSearch';
// import Destinations from './Destinations';
// import Footer from './Footer';
// import TopReasons from './Features';

// const Home = () => {
//   return (
//     <div>
//       <Navbar />

//       {/* Hero Section */}
//       <header style={styles.hero}>
//         <div style={styles.heroText}>
//           <h1 style={styles.title}>Fly Beyond <br /> Expectations.</h1>
//           <p style={styles.subtitle}>Smart booking for the modern traveler. No hidden fees, just great deals.</p>
//         </div>
//       </header>

//       {/* Flight Search overlapping bottom of hero */}
//      <div id="flight-search">
//  <FlightSearch />
// </div>

       


//       {/* Destinations Section */}
//       <div style={{padding: '60px 0', background: '#f4f7fe'}}>
//         <Destinations />
//       </div>

      
//       {/* Top Reasons / Features Section */}
//       <div style={{padding: '60px 0'}}>
//        <TopReasons />
//       </div>

//       {/* Footer */}
//       <Footer />
//     </div>
//   );
// };

// const styles = {
//   hero: {
//     height: '500px',
//     background: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?q=80&w=1920) center/cover',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     color: 'white',
//     position: 'relative',
//   },
//   heroText: { textAlign: 'center' },
//   title: { fontSize: '64px', fontWeight: '800', margin: 0, letterSpacing: '-2px' },
//   subtitle: { fontSize: '20px', opacity: 0.9 },
//   searchWrapper: {
//     marginTop: '-80px', // Pull it up to overlap the hero
//     display: 'flex',
//     justifyContent: 'center',
//     padding: '0 20px',
//     zIndex: 2,
//     position: 'relative',
//   },
// };

// export default Home;












///////////////////////////////////////////


import React from 'react';
import Navbar from './Navbar';
import FlightSearch from './FlightSearch';
import Destinations from './Destinations';
import SpecialOffers from './SpecialOffers';
import TopReasons from './Features';
import HowItWorks from './HowItWorks';
import TrustBadges from './TrustBadges';
import StatsCounter from './StatsCounter';
import RecentSearches from './RecentSearches';

import Footer from './Footer';
import Hero from './HeroSection';
import AboutUs from './AboutUs';
import TravelBlog from './TravelBlog';


const Home = () => {
  return (
    <div>
      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= HERO SECTION ================= */}
          <Hero />


      {/* ================= FLOATING FLIGHT SEARCH ================= */}
      {/* <div>
             <FlightSearch />
           </div> */}
     


      {/* ================= RECENT SEARCHES ================= */}
      <section style={styles.sectionGray}>
        <RecentSearches />
      </section>


      {/* ================= TRUST BADGES ================= */}
      <section style={styles.sectionWhite}>
        <TrustBadges />
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section style={styles.sectionGray}>
        <HowItWorks />
      </section>

      {/* ================= DESTINATIONS ================= */}
      <section style={styles.sectionWhite}>
        <Destinations />
      </section>

      {/* ================= SPECIAL OFFERS ================= */}
      <section style={styles.sectionGray}>
        <SpecialOffers />
      </section>

     
      <section style={styles.sectionWhite}>
        <TopReasons />
      </section> 

      <section>
        <TravelBlog />
      </section>


{/* 
      <section>
        <AboutUs />
      </section> */}

      {/* ================= LIVE STATS ================= */}
      <section>
        <StatsCounter />
      </section>

      
      

      {/* ================= FOOTER ================= */}
      <Footer />
    </div>
  );
};

const styles = {
  hero: {
    height: '420px',
    backgroundImage:
      'url(https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?q=80&w=1920)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  overlay: {
    position: 'absolute',
    inset: 0,
    background:
      'linear-gradient(180deg, rgba(0,0,0,0.45), rgba(0,0,0,0.65))',
  },

  heroContent: {
    position: 'relative',
    textAlign: 'center',
    color: '#fff',
    maxWidth: '900px',
    padding: '0 20px',
  },

  title: {
    fontSize: '56px',
    fontWeight: '800',
    marginBottom: '12px',
    letterSpacing: '-1.5px',
  },

  subtitle: {
    fontSize: '18px',
    opacity: 0.9,
  },

  searchWrapper: {
    marginTop: '-70px',
    display: 'flex',
    justifyContent: 'center',
    padding: '0 16px',
    position: 'relative',
    zIndex: 10,
  },

  searchCard: {
    width: '100%',
    maxWidth: '1200px',
    background: 'rgba(255,255,255,0.95)',
    backdropFilter: 'blur(12px)',
    borderRadius: '14px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
    padding: '20px',
  },

  sectionGray: {
    padding: '70px 0',
    background: '#f4f7fe',
  },

  sectionWhite: {
    padding: '70px 0',
    background: '#ffffff',
  },
};

export default Home;
