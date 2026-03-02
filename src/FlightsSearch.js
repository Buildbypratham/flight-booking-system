// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom"; // for navigation

// const FlightsSearch = () => {
//   const navigate = useNavigate();
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [date, setDate] = useState("");

//   const [recentFlights, setRecentFlights] = useState([
//     { from: "Mumbai", to: "Delhi", date: "2026-01-15" },
//     { from: "Bangalore", to: "Chennai", date: "2026-01-16" },
//   ]);

//   const popularFlights = [
//     { airline: "Air India", from: "New York", to: "Los Angeles", date: "2026-01-20", price: "$450", duration: "6h 30m" },
//     { airline: "Emirates", from: "London", to: "Paris", date: "2026-01-21", price: "$320", duration: "2h 15m" },
//     { airline: "ANA", from: "Tokyo", to: "Osaka", date: "2026-01-22", price: "$150", duration: "1h 20m" },
//     { airline: "Etihad", from: "Dubai", to: "London", date: "2026-01-23", price: "$500", duration: "7h 10m" },
//   ];

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (from && to && date) {
//       setRecentFlights([{ from, to, date }, ...recentFlights]);
//       alert(`Searching flights from ${from} → ${to} on ${date}`);
//       setFrom(""); setTo(""); setDate("");
//     }
//   };

//   const handleBook = (flight) => {
//     // Pass flight data to seat selection page
//     navigate("/seats", { state: { flight } });
//   };

//   return (
//     <div className="flight-search-realistic">
//       <h2 className="title">Search Flights</h2>

//       {/* Search Form */}
//       <form onSubmit={handleSearch} className="search-form">
//         <input
//           type="text"
//           placeholder="From"
//           value={from}
//           onChange={(e) => setFrom(e.target.value)}
//           required
//         />
//         <input
//           type="text"
//           placeholder="To"
//           value={to}
//           onChange={(e) => setTo(e.target.value)}
//           required
//         />
//         <input
//           type="date"
//           value={date}
//           onChange={(e) => setDate(e.target.value)}
//           required
//         />
//         <button type="submit">Search</button>
//       </form>

//       {/* Recent Flights */}
//       <div className="section">
//         <h3>Recent Searches</h3>
//         {recentFlights.length === 0 ? (
//           <p>No recent searches.</p>
//         ) : (
//           <div className="flights-list">
//             {recentFlights.map((f, idx) => (
//               <div key={idx} className="flight-card">
//                 <div>
//                   <strong>{f.from} → {f.to}</strong>
//                   <p>{f.date}</p>
//                 </div>
//                 <button onClick={() => handleBook({ airline: "Your Choice", ...f })}>
//                   Book
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Popular Flights */}
//       <div className="section">
//         <h3>Popular Flights</h3>
//         <div className="flights-list">
//           {popularFlights.map((f, idx) => (
//             <div key={idx} className="flight-card">
//               <div>
//                 <strong>{f.airline}</strong>
//                 <p>{f.from} → {f.to}</p>
//                 <p>{f.date} | {f.duration}</p>
//                 <p className="price">{f.price}</p>
//               </div>
//               <button onClick={() => handleBook(f)}>Book</button>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* CSS */}
//       <style>{`
//         .flight-search-realistic {
//           max-width: 700px;
//           margin: 40px auto;
//           padding: 25px;
//           background: #f7f9fc;
//           border-radius: 12px;
//           box-shadow: 0 6px 20px rgba(0,0,0,0.1);
//           font-family: Arial, sans-serif;
//         }

//         .title {
//           text-align: center;
//           color: #1a73e8;
//           margin-bottom: 20px;
//           font-size: 1.8rem;
//         }

//         .search-form {
//           display: flex;
//           gap: 10px;
//           margin-bottom: 25px;
//           flex-wrap: wrap;
//         }

//         .search-form input {
//           flex: 1;
//           padding: 12px 15px;
//           border-radius: 8px;
//           border: 1px solid #ccc;
//           font-size: 1rem;
//           transition: border 0.3s;
//         }

//         .search-form input:focus {
//           border: 2px solid #1a73e8;
//           outline: none;
//         }

//         .search-form button {
//           padding: 12px 20px;
//           border: none;
//           background-color: #1a73e8;
//           color: white;
//           border-radius: 8px;
//           cursor: pointer;
//           transition: background 0.3s, transform 0.2s;
//         }

//         .search-form button:hover {
//           background-color: #1666c1;
//           transform: translateY(-2px);
//         }

//         .section {
//           margin-bottom: 25px;
//         }

//         .section h3 {
//           margin-bottom: 12px;
//           color: #333;
//         }

//         .flights-list {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//         }

//         .flight-card {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           background: white;
//           padding: 12px 18px;
//           border-radius: 10px;
//           box-shadow: 0 2px 8px rgba(0,0,0,0.08);
//           transition: transform 0.2s, box-shadow 0.2s;
//         }

//         .flight-card:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 4px 12px rgba(0,0,0,0.12);
//         }

//         .flight-card button {
//           background-color: #1a73e8;
//           color: white;
//           border: none;
//           padding: 8px 16px;
//           border-radius: 8px;
//           cursor: pointer;
//           transition: background 0.3s, transform 0.2s;
//         }

//         .flight-card button:hover {
//           background-color: #1666c1;
//           transform: translateY(-2px);
//         }

//         .price {
//           font-weight: bold;
//           color: #1a73e8;
//         }

//         @media(max-width: 600px) {
//           .search-form {
//             flex-direction: column;
//           }
//           .search-form button {
//             width: 100%;
//           }
//           .flight-card {
//             flex-direction: column;
//             align-items: flex-start;
//             gap: 8px;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default FlightsSearch;




// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const FlightsSearch = () => {
//   const navigate = useNavigate();
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [date, setDate] = useState("");
//   const [searchResults, setSearchResults] = useState([]);

//   const [recentFlights, setRecentFlights] = useState([
//     { from: "Mumbai", to: "Delhi", date: "2026-01-15" },
//     { from: "Bangalore", to: "Chennai", date: "2026-01-16" },
//   ]);

//   const popularFlights = [
//     { airline: "Air India", from: "Mumbai", to: "Delhi", date: "2026-01-15", price: "$120", duration: "2h 10m" },
//     { airline: "IndiGo", from: "Mumbai", to: "Delhi", date: "2026-01-15", price: "$100", duration: "2h 15m" },
//     { airline: "Emirates", from: "London", to: "Paris", date: "2026-01-21", price: "$320", duration: "2h 15m" },
//     { airline: "ANA", from: "Tokyo", to: "Osaka", date: "2026-01-22", price: "$150", duration: "1h 20m" },
//     { airline: "Etihad", from: "Dubai", to: "London", date: "2026-01-23", price: "$500", duration: "7h 10m" },
//   ];

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (from && to && date) {
//       // Filter popular flights based on search
//       const filtered = popularFlights.filter(
//         (f) =>
//           f.from.toLowerCase() === from.toLowerCase() &&
//           f.to.toLowerCase() === to.toLowerCase() &&
//           f.date === date
//       );

//       setSearchResults(filtered);

//       // Add to recent searches
//       setRecentFlights([{ from, to, date }, ...recentFlights]);

//       // Clear form
//       setFrom(""); setTo(""); setDate("");
//     }
//   };

//   const handleBook = (flight) => {
//     navigate("/seats", { state: { flight } });
//   };

//   return (
//     <div className="flight-search-realistic">
//       <h2 className="title">Search Flights</h2>

//       {/* Search Form */}
//       <form onSubmit={handleSearch} className="search-form">
//         <input
//           type="text"
//           placeholder="From"
//           value={from}
//           onChange={(e) => setFrom(e.target.value)}
//           required
//         />
//         <input
//           type="text"
//           placeholder="To"
//           value={to}
//           onChange={(e) => setTo(e.target.value)}
//           required
//         />
//         <input
//           type="date"
//           value={date}
//           onChange={(e) => setDate(e.target.value)}
//           required
//         />
//         <button type="submit">Search</button>
//       </form>

//       {/* Search Results */}
//       <div className="section">
//         <h3>Search Results</h3>
//         {searchResults.length === 0 ? (
//           <p>No flights found. Try a different route or date.</p>
//         ) : (
//           <div className="flights-list">
//             {searchResults.map((f, idx) => (
//               <div key={idx} className="flight-card">
//                 <div>
//                   <strong>{f.airline}</strong>
//                   <p>{f.from} → {f.to}</p>
//                   <p>{f.date} | {f.duration}</p>
//                   <p className="price">{f.price}</p>
//                 </div>
//                 <button onClick={() => handleBook(f)}>Book</button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Recent Flights */}
//       <div className="section">
//         <h3>Recent Searches</h3>
//         {recentFlights.length === 0 ? (
//           <p>No recent searches.</p>
//         ) : (
//           <div className="flights-list">
//             {recentFlights.map((f, idx) => (
//               <div key={idx} className="flight-card">
//                 <div>
//                   <strong>{f.from} → {f.to}</strong>
//                   <p>{f.date}</p>
//                 </div>
//                 <button onClick={() => handleBook({ airline: "Your Choice", ...f })}>Book</button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* CSS */}
//       <style>{`
//         .flight-search-realistic {
//           max-width: 700px;
//           margin: 40px auto;
//           padding: 25px;
//           background: #f7f9fc;
//           border-radius: 12px;
//           box-shadow: 0 6px 20px rgba(0,0,0,0.1);
//           font-family: Arial, sans-serif;
//         }
//         .title { text-align: center; color: #1a73e8; margin-bottom: 20px; font-size: 1.8rem; }
//         .search-form { display: flex; gap: 10px; margin-bottom: 25px; flex-wrap: wrap; }
//         .search-form input { flex: 1; padding: 12px 15px; border-radius: 8px; border: 1px solid #ccc; font-size: 1rem; transition: border 0.3s; }
//         .search-form input:focus { border: 2px solid #1a73e8; outline: none; }
//         .search-form button { padding: 12px 20px; border: none; background-color: #1a73e8; color: white; border-radius: 8px; cursor: pointer; transition: background 0.3s, transform 0.2s; }
//         .search-form button:hover { background-color: #1666c1; transform: translateY(-2px); }
//         .section { margin-bottom: 25px; }
//         .section h3 { margin-bottom: 12px; color: #333; }
//         .flights-list { display: flex; flex-direction: column; gap: 12px; }
//         .flight-card { display: flex; justify-content: space-between; align-items: center; background: white; padding: 12px 18px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); transition: transform 0.2s, box-shadow 0.2s; }
//         .flight-card:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.12); }
//         .flight-card button { background-color: #1a73e8; color: white; border: none; padding: 8px 16px; border-radius: 8px; cursor: pointer; transition: background 0.3s, transform 0.2s; }
//         .flight-card button:hover { background-color: #1666c1; transform: translateY(-2px); }
//         .price { font-weight: bold; color: #1a73e8; }
//         @media(max-width: 600px) {
//           .search-form { flex-direction: column; }
//           .search-form button { width: 100%; }
//           .flight-card { flex-direction: column; align-items: flex-start; gap: 8px; }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default FlightsSearch;







// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const FlightsSearch = () => {
//   const navigate = useNavigate();
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [date, setDate] = useState("");
//   const [searchResults, setSearchResults] = useState([]);

//   const [recentFlights, setRecentFlights] = useState([
//     { from: "Mumbai", to: "Delhi", date: "2026-01-15" },
//     { from: "Bangalore", to: "Chennai", date: "2026-01-16" },
//   ]);

//   const popularFlights = [
//     { airline: "Air India", from: "Mumbai", to: "Delhi", date: "2026-01-15", price: "$120", duration: "2h 10m" },
//     { airline: "IndiGo", from: "Mumbai", to: "Delhi", date: "2026-01-15", price: "$100", duration: "2h 15m" },
//     { airline: "Emirates", from: "London", to: "Paris", date: "2026-01-21", price: "$320", duration: "2h 15m" },
//     { airline: "ANA", from: "Tokyo", to: "Osaka", date: "2026-01-22", price: "$150", duration: "1h 20m" },
//     { airline: "Etihad", from: "Dubai", to: "London", date: "2026-01-23", price: "$500", duration: "7h 10m" },
//   ];

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (from && to && date) {
//       // Filter popular flights for matching route + date
//       const filtered = popularFlights.filter(
//         (f) =>
//           f.from.toLowerCase() === from.toLowerCase() &&
//           f.to.toLowerCase() === to.toLowerCase() &&
//           f.date === date
//       );

//       setSearchResults(filtered);

//       // Add to recent searches
//       setRecentFlights([{ from, to, date }, ...recentFlights]);

//       // Clear form
//       setFrom("");
//       setTo("");
//       setDate("");
//     }
//   };

//   const handleBook = (flight) => {
//     navigate("/seats", { state: { flight } });
//   };

//   return (
//     <div className="flight-search-realistic">
//       <h2 className="title">Search Flights</h2>

//       {/* Search Form */}
//       <form onSubmit={handleSearch} className="search-form">
//         <input
//           type="text"
//           placeholder="From"
//           value={from}
//           onChange={(e) => setFrom(e.target.value)}
//           required
//         />
//         <input
//           type="text"
//           placeholder="To"
//           value={to}
//           onChange={(e) => setTo(e.target.value)}
//           required
//         />
//         <input
//           type="date"
//           value={date}
//           onChange={(e) => setDate(e.target.value)}
//           required
//         />
//         <button type="submit">Search</button>
//       </form>

//       {/* Search Results */}
//       {searchResults.length > 0 && (
//         <div className="section">
//           <h3>Flights Found</h3>
//           <div className="flights-list">
//             {searchResults.map((f, idx) => (
//               <div key={idx} className="flight-card">
//                 <div>
//                   <strong>{f.airline}</strong>
//                   <p>{f.from} → {f.to}</p>
//                   <p>{f.date} | {f.duration}</p>
//                   <p className="price">{f.price}</p>
//                 </div>
//                 <button onClick={() => handleBook(f)}>Book</button>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Recent Flights */}
//       <div className="section">
//         <h3>Recent Searches</h3>
//         {recentFlights.length === 0 ? (
//           <p>No recent searches.</p>
//         ) : (
//           <div className="flights-list">
//             {recentFlights.map((f, idx) => (
//               <div key={idx} className="flight-card">
//                 <div>
//                   <strong>{f.from} → {f.to}</strong>
//                   <p>{f.date}</p>
//                 </div>
//                 <button onClick={() => {
//                   // Search again using recent flight
//                   const filtered = popularFlights.filter(
//                     (flight) =>
//                       flight.from.toLowerCase() === f.from.toLowerCase() &&
//                       flight.to.toLowerCase() === f.to.toLowerCase() &&
//                       flight.date === f.date
//                   );
//                   setSearchResults(filtered);
//                 }}>Search</button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Most Popular Routes / Flights */}
//       <div className="section">
//         <h3>Most Used Routes & Popular Flights</h3>
//         <div className="flights-list">
//           {popularFlights.map((f, idx) => (
//             <div key={idx} className="flight-card">
//               <div>
//                 <strong>{f.airline}</strong>
//                 <p>{f.from} → {f.to}</p>
//                 <p>{f.date} | {f.duration}</p>
//                 <p className="price">{f.price}</p>
//               </div>
//               <button onClick={() => handleBook(f)}>Book</button>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* CSS */}
//       <style>{`
//         .flight-search-realistic {
//           max-width: 700px;
//           margin: 40px auto;
//           padding: 25px;
//           background: #f7f9fc;
//           border-radius: 12px;
//           box-shadow: 0 6px 20px rgba(0,0,0,0.1);
//           font-family: Arial, sans-serif;
//         }
//         .title { text-align: center; color: #1a73e8; margin-bottom: 20px; font-size: 1.8rem; }
//         .search-form { display: flex; gap: 10px; margin-bottom: 25px; flex-wrap: wrap; }
//         .search-form input { flex: 1; padding: 12px 15px; border-radius: 8px; border: 1px solid #ccc; font-size: 1rem; transition: border 0.3s; }
//         .search-form input:focus { border: 2px solid #1a73e8; outline: none; }
//         .search-form button { padding: 12px 20px; border: none; background-color: #1a73e8; color: white; border-radius: 8px; cursor: pointer; transition: background 0.3s, transform 0.2s; }
//         .search-form button:hover { background-color: #1666c1; transform: translateY(-2px); }
//         .section { margin-bottom: 25px; }
//         .section h3 { margin-bottom: 12px; color: #333; }
//         .flights-list { display: flex; flex-direction: column; gap: 12px; }
//         .flight-card { display: flex; justify-content: space-between; align-items: center; background: white; padding: 12px 18px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); transition: transform 0.2s, box-shadow 0.2s; }
//         .flight-card:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.12); }
//         .flight-card button { background-color: #1a73e8; color: white; border: none; padding: 8px 16px; border-radius: 8px; cursor: pointer; transition: background 0.3s, transform 0.2s; }
//         .flight-card button:hover { background-color: #1666c1; transform: translateY(-2px); }
//         .price { font-weight: bold; color: #1a73e8; }
//         @media(max-width: 600px) {
//           .search-form { flex-direction: column; }
//           .search-form button { width: 100%; }
//           .flight-card { flex-direction: column; align-items: flex-start; gap: 8px; }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default FlightsSearch;













import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "./BackButton";

const FlightsSearch = () => {
  const navigate = useNavigate();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const [recentFlights, setRecentFlights] = useState([
    { from: "Mumbai", to: "Delhi", date: "2026-01-15" },
    { from: "Bangalore", to: "Chennai", date: "2026-01-16" },
  ]);
  

  const popularFlights = [
    { airline: "Air India", from: "Mumbai", to: "Delhi", date: "2026-01-15", price: "$120", duration: "2h 10m" },
    { airline: "IndiGo", from: "Mumbai", to: "Delhi", date: "2026-01-15", price: "$100", duration: "2h 15m" },
    { airline: "Emirates", from: "London", to: "Paris", date: "2026-01-21", price: "$320", duration: "2h 15m" },
    { airline: "ANA", from: "Tokyo", to: "Osaka", date: "2026-01-22", price: "$150", duration: "1h 20m" },
    { airline: "Etihad", from: "Dubai", to: "London", date: "2026-01-23", price: "$500", duration: "7h 10m" },
  ];
  
const handleSearch = async (e) => {
  e.preventDefault();

  if (from && to && date) {
    try {
      const res = await fetch(
        `http://localhost:8080/flightssearch/search?from=${from}&to=${to}&date=${date}`
      );
      const data = await res.json();
      setSearchResults(data);
      setRecentFlights([{ from, to, date }, ...recentFlights]);
    } catch (err) {
      console.error("Search failed", err);
    }
  }
};


  const handleBook = (flight) => {
    navigate("/seats", { state: { flight } });
  };

  return (
    
    <div className="flight-search-page">
  <BackButton />
      {/* Header */}
      <div className="search-hero">
        <h2>Find the Best Flights ✈️</h2>
        <p>Compare prices, airlines & book your journey in minutes</p>
      </div>

      {/* Search Card */}
      <form onSubmit={handleSearch} className="search-card">
        <input placeholder="From city" value={from} onChange={(e) => setFrom(e.target.value)} />
        <input placeholder="To city" value={to} onChange={(e) => setTo(e.target.value)} />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button type="submit">Search Flights</button>
      </form>

      {/* Results */}
      {searchResults.length > 0 && (
        <div className="section">
          <h3>Available Flights</h3>
          <div className="flights-list">
            {searchResults.map((f, i) => (
              <div key={i} className="flight-card">
                <div>
                  <strong>{f.airline}</strong>
                  <p>{f.from} → {f.to}</p>
                  <span>{f.date} • {f.duration}</span>
                </div>
                <div className="right">
                  <span className="price">{f.price}</span>
                  <button onClick={() => handleBook(f)}>Book</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent */}
      <div className="section">
        <h3>Recent Searches</h3>
        <div className="flights-list">
          {recentFlights.map((f, i) => (
            <div key={i} className="flight-card compact">
              <div>
                <strong>{f.from} → {f.to}</strong>
                <span>{f.date}</span>
              </div>
              <button onClick={() => {
                const filtered = popularFlights.filter(
                  (x) => x.from === f.from && x.to === f.to && x.date === f.date
                );
                setSearchResults(filtered);
              }}>Search</button>
            </div>
          ))}
        </div>
      </div>

      {/* Popular */}
      <div className="section">
        <h3>Popular Routes</h3>
        <div className="flights-list">
          {popularFlights.map((f, i) => (
            <div key={i} className="flight-card">
              <div>
                <strong>{f.airline}</strong>
                <p>{f.from} → {f.to}</p>
                <span>{f.duration}</span>
              </div>
              <div className="right">
                <span className="price">{f.price}</span>
                <button onClick={() => handleBook(f)}>Book</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CSS */}
      <style>{`
        .flight-search-page {
          font-family: 'Segoe UI', sans-serif;
          background: #f4f6fb;
          padding-bottom: 60px;
        }

        .search-hero {
          background: linear-gradient(135deg, #2563eb, #1e40af);
          color: white;
          padding: 50px 10%;
          text-align: center;
        }

        .search-card {
          max-width: 900px;
          margin: -40px auto 40px;
          background: white;
          padding: 25px;
          border-radius: 18px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.12);
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 15px;
        }

        .search-card input {
          padding: 14px;
          border-radius: 10px;
          border: 1px solid #ddd;
          font-size: 0.95rem;
        }

        .search-card button {
          background: #fbbf24;
          border: none;
          font-weight: 600;
          border-radius: 10px;
          cursor: pointer;
        }

        .section {
          max-width: 900px;
          margin: auto;
          padding: 20px;
        }

        .flights-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .flight-card {
          background: white;
          padding: 16px 20px;
          border-radius: 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 4px 14px rgba(0,0,0,0.08);
        }

        .flight-card.compact {
          padding: 12px 18px;
        }

        .flight-card span {
          font-size: 0.85rem;
          color: #6b7280;
        }

        .right {
          text-align: right;
        }

        .price {
          font-weight: bold;
          color: #2563eb;
          display: block;
        }

        .flight-card button {
          margin-top: 6px;
          background: #2563eb;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 20px;
          cursor: pointer;
        }

        @media(max-width: 600px) {
          .flight-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .right {
            width: 100%;
            text-align: left;
          }
        }
      `}</style>
    </div>
  );
};

export default FlightsSearch;
