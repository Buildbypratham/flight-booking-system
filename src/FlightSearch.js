// import React, { useState } from 'react';
// import { Plane, MapPin, Calendar, Users, Search, ArrowRightLeft } from 'lucide-react';

// const FlightSearch = () => {
//   const [tripType, setTripType] = useState('round');

//   return (
//     <section style={styles.heroSection}>
//       <style>{`
//         @keyframes fadeInUp {
//           from { opacity: 0; transform: translateY(30px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .search-engine { animation: fadeInUp 0.8s ease-out both; }
//         .input-box:focus-within { border-color: #1a73e8 !important; background: #fff !important; box-shadow: 0 0 0 4px rgba(26, 115, 232, 0.1); }
//       `}</style>

//       {/* Hero Headline */}
//       <div style={styles.heroContent}>
//         <h1 style={styles.title}>Fly Beyond <br/><span style={{color: '#1a73e8'}}>Expectations.</span></h1>
//         <p style={styles.subtitle}>Smart booking for the modern traveler. No hidden fees, just great deals.</p>
//       </div>

//       {/* Search Widget */}
//       <div className="search-engine" style={styles.widget}>
//         {/* Trip Type Tabs */}
//         <div style={styles.tabContainer}>
//           <button 
//             onClick={() => setTripType('round')}
//             style={tripType === 'round' ? styles.activeTab : styles.tab}
//           >Round Trip</button>
//           <button 
//             onClick={() => setTripType('one')}
//             style={tripType === 'one' ? styles.activeTab : styles.tab}
//           >One Way</button>
//           <button style={styles.tab}>Multi-City</button>
//         </div>

//         {/* Input Grid */}
//         <div style={styles.grid}>
//           {/* From */}
//           <div className="input-box" style={styles.inputWrapper}>
//             <label style={styles.label}><MapPin size={12}/> Origin</label>
//             <div style={styles.inputField}>
//               <Plane size={18} style={styles.icon}/>
//               <input style={styles.input} placeholder="NYC - Kennedy" />
//             </div>
//           </div>

//           <div style={styles.swapBtn}><ArrowRightLeft size={16}/></div>

//           {/* To */}
//           <div className="input-box" style={styles.inputWrapper}>
//             <label style={styles.label}><MapPin size={12}/> Destination</label>
//             <div style={styles.inputField}>
//               <Plane size={18} style={{...styles.icon, transform: 'rotate(90deg)'}}/>
//               <input style={styles.input} placeholder="LHR - Heathrow" />
//             </div>
//           </div>

//           {/* Departure */}
//           <div className="input-box" style={styles.inputWrapper}>
//             <label style={styles.label}><Calendar size={12}/> Departure</label>
//             <input type="date" style={styles.dateInput} />
//           </div>

//           {/* Travelers */}
//           <div className="input-box" style={styles.inputWrapper}>
//             <label style={styles.label}><Users size={12}/> Travelers</label>
//             <select style={styles.dateInput}>
//               <option>1 Adult, Economy</option>
//               <option>2 Adults, Economy</option>
//               <option>1 Adult, Business</option>
//             </select>
//           </div>

//           {/* Search CTA */}
//           <button 
//             style={styles.searchBtn}
//             onClick={() => window.location.href = '/results'}
//           >
//             <Search size={20}/> <span>Find Flights</span>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// const styles = {
//   heroSection: {
//     height: '600px',
//     background: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.2)), url(https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?q=80&w=2000) center/cover',
//     display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
//     padding: '0 20px', fontFamily: "'Plus Jakarta Sans', sans-serif"
//   },
//   heroContent: { textAlign: 'center', color: 'white', marginBottom: '40px' },
//   title: { fontSize: '64px', fontWeight: '800', margin: 0, letterSpacing: '-2px', lineHeight: '1.1' },
//   subtitle: { fontSize: '18px', opacity: 0.9, marginTop: '15px', fontWeight: '400' },
//   widget: {
//     background: 'white', maxWidth: '1200px', width: '100%', borderRadius: '32px',
//     padding: '40px', boxShadow: '0 30px 60px rgba(0,0,0,0.15)', border: '1px solid rgba(255,255,255,0.3)'
//   },
//   tabContainer: { display: 'flex', gap: '30px', marginBottom: '30px', borderBottom: '1px solid #f1f3f4' },
//   tab: { background: 'none', border: 'none', fontWeight: '600', color: '#5f6368', cursor: 'pointer', paddingBottom: '15px', fontSize: '14px' },
//   activeTab: { background: 'none', border: 'none', fontWeight: '800', color: '#1a73e8', cursor: 'pointer', paddingBottom: '12px', fontSize: '14px', borderBottom: '3px solid #1a73e8' },
//   grid: { display: 'grid', gridTemplateColumns: '1fr auto 1fr 0.8fr 0.8fr auto', gap: '15px', alignItems: 'flex-end' },
//   inputWrapper: { display: 'flex', flexDirection: 'column', gap: '8px', background: '#f8fafc', padding: '12px 16px', borderRadius: '16px', border: '1px solid #edf2f7' },
//   label: { fontSize: '11px', fontWeight: '800', color: '#1a73e8', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '5px' },
//   inputField: { display: 'flex', alignItems: 'center', gap: '10px' },
//   icon: { color: '#bdc1c6' },
//   input: { background: 'none', border: 'none', width: '100%', fontSize: '15px', fontWeight: '700', outline: 'none' },
//   dateInput: { background: 'none', border: 'none', width: '100%', fontSize: '14px', fontWeight: '700', outline: 'none', cursor: 'pointer' },
//   swapBtn: { padding: '10px', background: 'white', border: '1px solid #edf2f7', borderRadius: '50%', color: '#5f6368', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' },
//   searchBtn: { background: '#1a73e8', color: 'white', border: 'none', borderRadius: '16px', padding: '0 30px', fontWeight: '800', cursor: 'pointer', height: '56px', display: 'flex', alignItems: 'center', gap: '10px', transition: '0.3s' }
// };

// export default FlightSearch;





// import React, { useState } from 'react';
// import { Plane, MapPin, Calendar, Users, Search, ArrowRightLeft } from 'lucide-react';

// const FlightSearch = () => {
//   const [tripType, setTripType] = useState('round');

//   return (
//     <section style={styles.heroSection}>
//       <style>{`
//         @keyframes fadeInUp {
//           from { opacity: 0; transform: translateY(30px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         .search-engine { animation: fadeInUp 0.8s ease-out both; }

//         .input-box:focus-within {
//           border-color: #1a73e8 !important;
//           background: #fff !important;
//           box-shadow: 0 0 0 6px rgba(26, 115, 232, 0.15);
//         }

//         .tab:hover { transform: scale(1.05); transition: 0.3s; }
//         .search-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 12px rgba(26,115,232,0.3); transition: 0.3s; }
//       `}</style>

//       {/* Hero Headline */}
//       <div style={styles.heroContent}>
//         <h1 style={styles.title}>Fly Beyond <br/><span style={{color: '#1a73e8', textShadow:'0 4px 15px rgba(0,0,0,0.35)'}}>Expectations.</span></h1>
//         <p style={styles.subtitle}>Smart booking for the modern traveler. No hidden fees, just great deals.</p>
//       </div>

//       {/* Search Widget */}
//       <div className="search-engine" style={styles.widget}>
//         {/* Trip Type Tabs */}
//         <div style={styles.tabContainer}>
//           <button 
//             onClick={() => setTripType('round')}
//             style={tripType === 'round' ? styles.activeTab : styles.tab}
//           >Round Trip</button>
//           <button 
//             onClick={() => setTripType('one')}
//             style={tripType === 'one' ? styles.activeTab : styles.tab}
//           >One Way</button>
//           <button style={styles.tab}>Multi-City</button>
//         </div>

//         {/* Input Grid */}
//         <div style={styles.grid}>
//           {/* From */}
//           <div className="input-box" style={styles.inputWrapper}>
//             <label style={styles.label}><MapPin size={12}/> Origin</label>
//             <div style={styles.inputField}>
//               <Plane size={18} style={styles.icon}/>
//               <input style={styles.input} placeholder="NYC - Kennedy" />
//             </div>
//           </div>

//           <div style={styles.swapBtn}><ArrowRightLeft size={16}/></div>

//           {/* To */}
//           <div className="input-box" style={styles.inputWrapper}>
//             <label style={styles.label}><MapPin size={12}/> Destination</label>
//             <div style={styles.inputField}>
//               <Plane size={18} style={{...styles.icon, transform: 'rotate(90deg)'}}/>
//               <input style={styles.input} placeholder="LHR - Heathrow" />
//             </div>
//           </div>

//           {/* Departure */}
//           <div className="input-box" style={styles.inputWrapper}>
//             <label style={styles.label}><Calendar size={12}/> Departure</label>
//             <input type="date" style={styles.dateInput} />
//           </div>

//           {/* Travelers */}
//           <div className="input-box" style={styles.inputWrapper}>
//             <label style={styles.label}><Users size={12}/> Travelers</label>
//             <select style={styles.dateInput}>
//               <option>1 Adult, Economy</option>
//               <option>2 Adults, Economy</option>
//               <option>1 Adult, Business</option>
//             </select>
//           </div>

//           {/* Search CTA */}
//           <button 
//             style={styles.searchBtn}
//             onClick={() => window.location.href = '/results'}
//           >
//             <Search size={20}/> <span>Find Flights</span>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// const styles = {
//   heroSection: {
//     minHeight: '500px',
//     background: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.25)), url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05) center/cover no-repeat',
//     display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
//     padding: '60px 20px', fontFamily: "'Plus Jakarta Sans', sans-serif",
//   },
//   heroContent: { textAlign: 'center', color: 'white', marginBottom: '30px' },
//   title: { fontSize: '52px', fontWeight: '800', margin: 0, letterSpacing: '-1.5px', lineHeight: '1.1' },
//   subtitle: { fontSize: '16px', opacity: 0.9, marginTop: '15px', fontWeight: '400' },
//   widget: {
//     background: 'white', maxWidth: '1100px', width: '100%', borderRadius: '32px',
//     padding: '30px', boxShadow: '0 20px 50px rgba(0,0,0,0.15)', border: '1px solid rgba(255,255,255,0.3)'
//   },
//   tabContainer: { display: 'flex', gap: '25px', marginBottom: '25px', borderBottom: '1px solid #f1f3f4' },
//   tab: { background: 'none', border: 'none', fontWeight: '600', color: '#5f6368', cursor: 'pointer', paddingBottom: '12px', fontSize: '13px' },
//   activeTab: { background: 'none', border: 'none', fontWeight: '800', color: '#1a73e8', cursor: 'pointer', paddingBottom: '12px', fontSize: '13px', borderBottom: '3px solid #1a73e8' },
//   grid: { display: 'grid', gridTemplateColumns: '1fr auto 1fr 0.8fr 0.8fr auto', gap: '15px', alignItems: 'flex-end' },
//   inputWrapper: { display: 'flex', flexDirection: 'column', gap: '6px', background: '#f8fafc', padding: '12px 16px', borderRadius: '16px', border: '1px solid #edf2f7' },
//   label: { fontSize: '11px', fontWeight: '800', color: '#1a73e8', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '5px' },
//   inputField: { display: 'flex', alignItems: 'center', gap: '10px' },
//   icon: { color: '#bdc1c6' },
//   input: { background: 'none', border: 'none', width: '100%', fontSize: '14px', fontWeight: '700', outline: 'none' },
//   dateInput: { background: 'none', border: 'none', width: '100%', fontSize: '14px', fontWeight: '700', outline: 'none', cursor: 'pointer' },
//   swapBtn: { padding: '10px', background: 'white', border: '1px solid #edf2f7', borderRadius: '50%', color: '#5f6368', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' },
//   searchBtn: { background: 'linear-gradient(135deg, #1a73e8, #4dabf7)', color: 'white', border: 'none', borderRadius: '16px', padding: '0 30px', fontWeight: '800', cursor: 'pointer', height: '56px', display: 'flex', alignItems: 'center', gap: '10px', transition: '0.3s' }
// };

// export default FlightSearch;





// import React, { useState } from "react";
// import { Plane, MapPin, Calendar, Users, Search } from "lucide-react";
// import BackButton from "./BackButton";

// const FlightSearch = () => {
//   const [tripType, setTripType] = useState("round");
//   const [multiCities, setMultiCities] = useState([{ from: "", to: "", date: "" }]);
//   const [travelers, setTravelers] = useState("1 Adult, Economy");

//   const handleAddCity = () => {
//     setMultiCities([...multiCities, { from: "", to: "", date: "" }]);
//   };

//   const handleRemoveCity = (index) => {
//     setMultiCities(multiCities.filter((_, i) => i !== index));
//   };

//   const handleChangeCity = (index, field, value) => {
//     const updated = [...multiCities];
//     updated[index][field] = value;
//     setMultiCities(updated);
//   };

//   return (
//     <div style={styles.searchWrapper}>
//       <div style={styles.widget}>
     
//         {/* Trip Type Tabs */}
//         <div style={styles.tabContainer}>
//           <button
//             onClick={() => setTripType("round")}
//             style={tripType === "round" ? styles.activeTab : styles.tab}
//           >
//             Round Trip
//           </button>
//           <button
//             onClick={() => setTripType("one")}
//             style={tripType === "one" ? styles.activeTab : styles.tab}
//           >
//             One Way
//           </button>
//           <button
//             onClick={() => setTripType("multi")}
//             style={tripType === "multi" ? styles.activeTab : styles.tab}
//           >
//             Multi-City
//           </button>
//         </div>

//         {/* Input Grid */}
//         {tripType !== "multi" ? (
//           <div style={styles.grid}>
//             {/* From */}
//             <div style={styles.inputWrapper}>
//               <label style={styles.label}>
//                 <MapPin size={12} /> Origin
//               </label>
//               <div style={styles.inputField}>
//                 <Plane size={18} style={styles.icon} />
//                 <input style={styles.input} placeholder="NYC - Kennedy" />
//               </div>
//             </div>

          
//             {/* To */}
//             <div style={styles.inputWrapper}>
//               <label style={styles.label}>
//                 <MapPin size={12} /> Destination
//               </label>
//               <div style={styles.inputField}>
//                 <Plane size={18} style={{ ...styles.icon, transform: "rotate(90deg)" }} />
//                 <input style={styles.input} placeholder="LHR - Heathrow" />
//               </div>
//             </div>

//             {/* Departure */}
//             <div style={styles.inputWrapper}>
//               <label style={styles.label}>
//                 <Calendar size={12} /> Departure
//               </label>
//               <input type="date" style={styles.dateInput} />
//             </div>

//             {/* Travelers */}
//             <div style={styles.inputWrapper}>
//               <label style={styles.label}>
//                 <Users size={12} /> Travelers
//               </label>
//               <select
//                 style={styles.dateInput}
//                 value={travelers}
//                 onChange={(e) => setTravelers(e.target.value)}
//               >
//                 <option>1 Adult, Economy</option>
//                 <option>2 Adults, Economy</option>
//                 <option>1 Adult, Business</option>
//               </select>
//             </div>

//             <button
//               style={styles.searchBtn}
//               onClick={() => window.location.href = "/results"}
//             >
//               <Search size={20} /> Find Flights
//             </button>
//           </div>
//         ) : (
//           <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
//             {multiCities.map((city, index) => (
//               <div key={index} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
//                 <div style={styles.inputWrapper}>
//                   <label style={styles.label}>From</label>
//                   <input
//                     style={styles.input}
//                     placeholder="NYC - Kennedy"
//                     value={city.from}
//                     onChange={(e) => handleChangeCity(index, "from", e.target.value)}
//                   />
//                 </div>
//                 <div style={styles.inputWrapper}>
//                   <label style={styles.label}>To</label>
//                   <input
//                     style={styles.input}
//                     placeholder="LHR - Heathrow"
//                     value={city.to}
//                     onChange={(e) => handleChangeCity(index, "to", e.target.value)}
//                   />
//                 </div>
//                 <div style={styles.inputWrapper}>
//                   <label style={styles.label}>Date</label>
//                   <input
//                     type="date"
//                     style={styles.dateInput}
//                     value={city.date}
//                     onChange={(e) => handleChangeCity(index, "date", e.target.value)}
//                   />
//                 </div>
//                 {multiCities.length > 1 && (
//                   <button onClick={() => handleRemoveCity(index)} style={styles.removeBtn}>
//                     ×
//                   </button>
//                 )}
//               </div>
//             ))}
//             <button onClick={handleAddCity} style={styles.addBtn}>
//               + Add Another Flight
//             </button>
//             <button
//               style={{ ...styles.searchBtn, alignSelf: "flex-end", marginTop: "10px" }}
//               onClick={() => window.location.href = "/results"}
//             >
//               <Search size={20} /> Find Flights
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// const styles = {
//   searchWrapper: {
//     position: "absolute",
//     bottom: "0",
//     left: "0",
//     width: "100%",
//     display: "flex",
//     justifyContent: "center",
//     padding: "0 20px",
//     zIndex: 2,
//   },
//   widget: {
//     background: "white",
//     maxWidth: "12000px",
//     width: "100%",
//     borderRadius: "32px",
//     padding: "30px 40px",
//     boxShadow: "0 30px 60px rgba(0,0,0,0.15)",
//     border: "1px solid rgba(255,255,255,0.3)",
//   },
//   tabContainer: {
//     display: "flex",
//     gap: "30px",
//     marginBottom: "20px",
//     borderBottom: "1px solid #f1f3f4",
//   },
//   tab: {
//     background: "none",
//     border: "none",
//     fontWeight: "600",
//     color: "#5f6368",
//     cursor: "pointer",
//     paddingBottom: "10px",
//     fontSize: "14px",
//   },
//   activeTab: {
//     background: "none",
//     border: "none",
//     fontWeight: "800",
//     color: "#1a73e8",
//     cursor: "pointer",
//     paddingBottom: "8px",
//     fontSize: "14px",
//     borderBottom: "3px solid #1a73e8",
//   },
//   // grid: {
//   //   display: "grid",
//   //   gridTemplateColumns: "1fr auto 1fr 0.8fr 0.8fr auto",
//   //   gap: "15px",
//   //   alignItems: "flex-end",
//   // },

//   grid: {
//   display: "grid",
//   gridTemplateColumns: "1fr 1fr 0.8fr 0.8fr auto",
//   gap: "15px",
//   alignItems: "flex-end",
// },

//   inputWrapper: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "6px",
//     background: "#f8fafc",
//     padding: "12px 16px",
//     borderRadius: "16px",
//     border: "1px solid #edf2f7",
//   },
//   label: {
//     fontSize: "11px",
//     fontWeight: "800",
//     color: "#1a73e8",
//     textTransform: "uppercase",
//   },
//   inputField: { display: "flex", alignItems: "center", gap: "10px" },
//   icon: { color: "#bdc1c6" },
//   input: { background: "none", border: "none", width: "100%", fontSize: "15px", fontWeight: "700", outline: "none" },
//   dateInput: { background: "none", border: "none", width: "100%", fontSize: "14px", fontWeight: "700", outline: "none", cursor: "pointer" },


//   // swapBtn: {
//   //   padding: "10px",
//   //   background: "white",
//   //   border: "1px solid #edf2f7",
//   //   borderRadius: "50%",
//   //   color: "#5f6368",
//   //   cursor: "pointer",
//   //   display: "flex",
//   //   alignItems: "center",
//   //   justifyContent: "center",
//   //   marginBottom: "10px",
//   // },
//   searchBtn: {
//     background: "#1a73e8",
//     color: "white",
//     border: "none",
//     borderRadius: "16px",
//     padding: "0 30px",
//     fontWeight: "800",
//     cursor: "pointer",
//     height: "56px",
//     display: "flex",
//     alignItems: "center",
//     gap: "10px",
//     transition: "0.3s",
//   },
//   addBtn: {
//     background: "#f1f3f4",
//     border: "none",
//     borderRadius: "12px",
//     padding: "10px 20px",
//     fontWeight: "700",
//     cursor: "pointer",
//     alignSelf: "flex-start",
//   },
//   removeBtn: {
//     background: "red",
//     color: "white",
//     border: "none",
//     borderRadius: "50%",
//     width: "28px",
//     height: "28px",
//     cursor: "pointer",
//     fontWeight: "700",
//   },
// };

// export default FlightSearch;





import React, { useState, useEffect } from "react";
import { Plane, MapPin, Calendar, Users, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BackButton from "./BackButton";

const FlightSearch = () => {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState("round");
  const [multiCities, setMultiCities] = useState([{ from: "", to: "", date: "" }]);
  const [travelers, setTravelers] = useState("1 Adult, Economy");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check if user is logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);
  }, []);

  const handleAddCity = () => setMultiCities([...multiCities, { from: "", to: "", date: "" }]);
  const handleRemoveCity = (index) => setMultiCities(multiCities.filter((_, i) => i !== index));
  const handleChangeCity = (index, field, value) => {
    const updated = [...multiCities];
    updated[index][field] = value;
    setMultiCities(updated);
  };

  // Add search to recent searches (max 5)
  const addSearchToRecent = (from, to, date) => {
    if (!isLoggedIn) return;
    const saved = JSON.parse(localStorage.getItem("recentSearches")) || [];
    const updated = [
      { from, to, date },
      ...saved.filter((s) => !(s.from === from && s.to === to && s.date === date))
    ].slice(0, 5);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };

  // Handle search button
  const handleSearch = () => {
    // if (!isLoggedIn) {
    //   alert("Please login to search flights ✈️");
    //   navigate("/login");
    //   return;
    // }

    if (tripType === "multi") {
      multiCities.forEach((city) => addSearchToRecent(city.from, city.to, city.date));
    } else {
      const city = multiCities[0];
      addSearchToRecent(city.from, city.to, city.date);
    }

    navigate("/results", { state: { tripType, multiCities, travelers } });
  };

  return (
    <div style={styles.searchWrapper}>
      <div style={styles.widget}>
        {/* Trip Type Tabs */}
        <div style={styles.tabContainer}>
          {["round", "one", "multi"].map((type) => (
            <button
              key={type}
              onClick={() => setTripType(type)}
              style={tripType === type ? styles.activeTab : styles.tab}
            >
              {type === "round" ? "Round Trip" : type === "one" ? "One Way" : "Multi-City"}
            </button>
          ))}
        </div>

        {/* Input Grid */}
        {tripType !== "multi" ? (
          <div style={styles.grid}>
            {/* From */}
            <div style={styles.inputWrapper}>
              <label style={styles.label}>
                <MapPin size={12} /> Origin
              </label>
              <div style={styles.inputField}>
                <Plane size={18} style={styles.icon} />
                <input
                  style={styles.input}
                  placeholder="NYC - Kennedy"
                  value={multiCities[0].from}
                  onChange={(e) => handleChangeCity(0, "from", e.target.value)}
                />
              </div>
            </div>

            {/* To */}
            <div style={styles.inputWrapper}>
              <label style={styles.label}>
                <MapPin size={12} /> Destination
              </label>
              <div style={styles.inputField}>
                <Plane size={18} style={{ ...styles.icon, transform: "rotate(90deg)" }} />
                <input
                  style={styles.input}
                  placeholder="LHR - Heathrow"
                  value={multiCities[0].to}
                  onChange={(e) => handleChangeCity(0, "to", e.target.value)}
                />
              </div>
            </div>

            {/* Departure */}
            <div style={styles.inputWrapper}>
              <label style={styles.label}>
                <Calendar size={12} /> Departure
              </label>
              <input
                type="date"
                style={styles.dateInput}
                value={multiCities[0].date}
                onChange={(e) => handleChangeCity(0, "date", e.target.value)}
              />
            </div>

            {/* Travelers */}
            <div style={styles.inputWrapper}>
              <label style={styles.label}>
                <Users size={12} /> Travelers
              </label>
              <select
                style={styles.dateInput}
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
              >
                <option>1 Adult, Economy</option>
                <option>2 Adults, Economy</option>
                <option>1 Adult, Business</option>
              </select>
            </div>

            <button style={styles.searchBtn} onClick={handleSearch}>
              <Search size={20} /> Find Flights
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            {multiCities.map((city, index) => (
              <div key={index} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <div style={styles.inputWrapper}>
                  <label style={styles.label}>From</label>
                  <input
                    style={styles.input}
                    placeholder="NYC - Kennedy"
                    value={city.from}
                    onChange={(e) => handleChangeCity(index, "from", e.target.value)}
                  />
                </div>
                <div style={styles.inputWrapper}>
                  <label style={styles.label}>To</label>
                  <input
                    style={styles.input}
                    placeholder="LHR - Heathrow"
                    value={city.to}
                    onChange={(e) => handleChangeCity(index, "to", e.target.value)}
                  />
                </div>
                <div style={styles.inputWrapper}>
                  <label style={styles.label}>Date</label>
                  <input
                    type="date"
                    style={styles.dateInput}
                    value={city.date}
                    onChange={(e) => handleChangeCity(index, "date", e.target.value)}
                  />
                </div>
                {multiCities.length > 1 && (
                  <button onClick={() => handleRemoveCity(index)} style={styles.removeBtn}>
                    ×
                  </button>
                )}
              </div>
            ))}
            <button onClick={handleAddCity} style={styles.addBtn}>
              + Add Another Flight
            </button>
            <button
              style={{ ...styles.searchBtn, alignSelf: "flex-end", marginTop: "10px" }}
              onClick={handleSearch}
            >
              <Search size={20} /> Find Flights
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// =================== Keep all your CSS/UI as is ===================

const styles = {
  searchWrapper: {
    position: "absolute",
    bottom: "0",
    left: "0",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    padding: "0 20px",
    zIndex: 2,
  },
  widget: {
    background: "white",
    maxWidth: "12000px",
    width: "100%",
    borderRadius: "32px",
    padding: "30px 40px",
    boxShadow: "0 30px 60px rgba(0,0,0,0.15)",
    border: "1px solid rgba(255,255,255,0.3)",
  },
  tabContainer: {
    display: "flex",
    gap: "30px",
    marginBottom: "20px",
    borderBottom: "1px solid #f1f3f4",
  },
  tab: {
    background: "none",
    border: "none",
    fontWeight: "600",
    color: "#5f6368",
    cursor: "pointer",
    paddingBottom: "10px",
    fontSize: "14px",
  },
  activeTab: {
    background: "none",
    border: "none",
    fontWeight: "800",
    color: "#1a73e8",
    cursor: "pointer",
    paddingBottom: "8px",
    fontSize: "14px",
    borderBottom: "3px solid #1a73e8",
  },
  // grid: {
  //   display: "grid",
  //   gridTemplateColumns: "1fr auto 1fr 0.8fr 0.8fr auto",
  //   gap: "15px",
  //   alignItems: "flex-end",
  // },

  grid: {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 0.8fr 0.8fr auto",
  gap: "15px",
  alignItems: "flex-end",
},

  inputWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    background: "#f8fafc",
    padding: "12px 16px",
    borderRadius: "16px",
    border: "1px solid #edf2f7",
  },
  label: {
    fontSize: "11px",
    fontWeight: "800",
    color: "#1a73e8",
    textTransform: "uppercase",
  },
  inputField: { display: "flex", alignItems: "center", gap: "10px" },
  icon: { color: "#bdc1c6" },
  input: { background: "none", border: "none", width: "100%", fontSize: "15px", fontWeight: "700", outline: "none" },
  dateInput: { background: "none", border: "none", width: "100%", fontSize: "14px", fontWeight: "700", outline: "none", cursor: "pointer" },


  // swapBtn: {
  //   padding: "10px",
  //   background: "white",
  //   border: "1px solid #edf2f7",
  //   borderRadius: "50%",
  //   color: "#5f6368",
  //   cursor: "pointer",
  //   display: "flex",
  //   alignItems: "center",
  //   justifyContent: "center",
  //   marginBottom: "10px",
  // },
  searchBtn: {
    background: "#1a73e8",
    color: "white",
    border: "none",
    borderRadius: "16px",
    padding: "0 30px",
    fontWeight: "800",
    cursor: "pointer",
    height: "56px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    transition: "0.3s",
  },
  addBtn: {
    background: "#f1f3f4",
    border: "none",
    borderRadius: "12px",
    padding: "10px 20px",
    fontWeight: "700",
    cursor: "pointer",
    alignSelf: "flex-start",
  },
  removeBtn: {
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: "28px",
    height: "28px",
    cursor: "pointer",
    fontWeight: "700",
  },
};

 export default FlightSearch;