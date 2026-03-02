import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
 import BackButton from "./BackButton";

const routes = [
  { from: "Mumbai", to: "Paris", country: "France", price: "₹65,000", duration: "9h 45m", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34" },
  { from: "Delhi", to: "Dubai", country: "UAE", price: "₹48,000", duration: "3h 30m", img: "https://images.unsplash.com/photo-1526495124232-a04e1849168c" },
  { from: "Bangalore", to: "Bali", country: "Indonesia", price: "₹42,000", duration: "8h 10m", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4" },
  { from: "Mumbai", to: "London", country: "UK", price: "₹72,000", duration: "9h 20m", img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e" },
  { from: "Delhi", to: "Tokyo", country: "Japan", price: "₹68,000", duration: "7h 10m", img: "https://images.unsplash.com/photo-1549693578-d683be217e58" },
];

const DestinationDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Get the clicked route from state; fallback to first route
  const initialRoute = location.state || routes[0];
  const [selectedRoute, setSelectedRoute] = useState(initialRoute);

  return (
    <section style={{ padding: "50px 5%", background: "#020617", color: "white", fontFamily: "Poppins, sans-serif" }}>
      {/* Title */}
      <BackButton />
      <h1 style={{ textAlign: "center", fontSize: "42px", fontWeight: 900, marginBottom: 10 }}>
        {selectedRoute.from} → {selectedRoute.to}
      </h1>
      <p style={{ textAlign: "center", opacity: 0.8, marginBottom: 40 }}>
        {selectedRoute.country} · Duration: {selectedRoute.duration} · Price: {selectedRoute.price}
      </p>

      <div style={{ display: "flex", gap: 40, flexWrap: "wrap", justifyContent: "center" }}>
        {/* Main Image */}
        <div style={{ flex: "1 1 400px", borderRadius: 24, overflow: "hidden", boxShadow: "0 20px 50px rgba(26,115,232,0.6)" }}>
          <img src={selectedRoute.img} alt={selectedRoute.to} style={{ width: "100%", objectFit: "cover", height: 300, transition: "transform 0.8s" }} />
        </div>
       



        {/* Info Panel */}
        <div style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ background: "#111428", padding: 20, borderRadius: 20, boxShadow: "0 15px 40px rgba(26,115,232,0.4)" }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 15 }}>Route Info</h2>
            <p>From: {selectedRoute.from}</p>
            <p>To: {selectedRoute.to}</p>
            <p>Country: {selectedRoute.country}</p>
            <p>Duration: {selectedRoute.duration}</p>
            <p style={{ fontWeight: 700, color: "#facc15" }}>Price: {selectedRoute.price}</p>
           <button
  style={{
    marginTop: 20,
    width: "100%",
    padding: 14,
    borderRadius: 999,
    border: "none",
    background: "#2563eb",
    fontWeight: 700,
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.3s ease",
  }}
  onClick={() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first to book flight ✈️");
      navigate("/login");
      return;
    }

    navigate("/seats", { state: selectedRoute });
  }}
  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
>
  Book Now ✈️
</button>
          </div>

          {/* Traveler Reviews */}
          <div style={{ background: "#111428", padding: 20, borderRadius: 20, boxShadow: "0 12px 35px rgba(26,115,232,0.35)" }}>
            <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 15 }}>Traveler Reviews</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ padding: 12, background: "#1a1f3a", borderRadius: 14 }}>
                <strong>John Doe</strong>
                <p style={{ marginTop: 4, fontSize: 14 }}>Amazing trip! Loved everything about the flight and the city.</p>
              </div>
              <div style={{ padding: 12, background: "#1a1f3a", borderRadius: 14 }}>
                <strong>Alice Smith</strong>
                <p style={{ marginTop: 4, fontSize: 14 }}>Great experience, smooth travel!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Other Routes */}
      <div style={{ marginTop: 50 }}>
        <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Other Popular Routes</h3>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
          {routes.map((r, i) => (
            <div
              key={i}
              onClick={() => setSelectedRoute(r)}
              style={{
                flex: "0 0 200px",
                cursor: "pointer",
                borderRadius: 20,
                overflow: "hidden",
                boxShadow: selectedRoute.to === r.to ? "0 20px 50px rgba(26,115,232,0.6)" : "0 10px 30px rgba(0,0,0,0.3)",
                border: selectedRoute.to === r.to ? "2px solid #1a73e8" : "none",
                transition: "all 0.3s",
              }}
            >
              <img src={r.img} alt={r.to} style={{ width: "100%", height: 140, objectFit: "cover" }} />
              <div style={{ padding: 10, background: "#111428", color: "white" }}>
                <p style={{ fontWeight: 700 }}>{r.from} → {r.to}</p>
                <p style={{ fontSize: 12, opacity: 0.8 }}>{r.country}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationDetails;
