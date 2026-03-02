import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import BackButton from "./BackButton";

const allFlights = [
  {
    airline: "IndiGo",
    from: "Mumbai",
    to: "Delhi",
    date: "15 Jan",
    time: "06:00 - 08:10",
    duration: "2h 10m",
    price: 5200,
  },
  {
    airline: "Air India",
    from: "Mumbai",
    to: "Delhi",
    date: "15 Jan",
    time: "09:00 - 11:20",
    duration: "2h 20m",
    price: 6100,
  },
  {
    airline: "Vistara",
    from: "Bangalore",
    to: "Goa",
    date: "18 Jan",
    time: "13:30 - 14:45",
    duration: "1h 15m",
    price: 4300,
  },
];

const FlightResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [results, setResults] = useState([]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const from = params.get("from");
    const to = params.get("to");
    const date = params.get("date");

    if (!from || !to) return;

    const filtered = allFlights.filter(
      (f) =>
        f.from === from &&
        f.to === to &&
        f.date === date
    );

    setResults(filtered);
  }, [location.search]);

  return (
    <div style={{ background: "#f4f7fe", minHeight: "100vh" }}>
      <Navbar />
      <BackButton />

      <div style={{ maxWidth: "1200px", margin: "30px auto", padding: "0 20px" }}>
        <h2 style={{ fontWeight: 800 }}>
          Flights from {new URLSearchParams(location.search).get("from")} →{" "}
          {new URLSearchParams(location.search).get("to")}
        </h2>

        {results.length === 0 && (
          <div style={styles.empty}>
            No flights found for this route.
          </div>
        )}

        {results.map((f, i) => (
          <div key={i} style={styles.card}>
            <div>
              <h3>{f.airline}</h3>
              <p>{f.time}</p>
              <p>{f.duration}</p>
            </div>

            <div style={{ textAlign: "right" }}>
              <h3>₹{f.price}</h3>
              <button
                style={styles.btn}
                onClick={() => navigate("/seats")}
              >
                Select
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    borderRadius: "16px",
    padding: "20px",
    marginBottom: "16px",
    display: "flex",
    justifyContent: "space-between",
    boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
  },
  btn: {
    background: "#1a73e8",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px",
    cursor: "pointer",
  },
  empty: {
    background: "#fff",
    padding: "30px",
    borderRadius: "14px",
    marginTop: "20px",
    textAlign: "center",
    fontWeight: 600,
  },
};

export default FlightResults;
