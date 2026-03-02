import React, { useState } from "react";
import BackButton from "./BackButton";

const PriceAlerts = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      from: "Mumbai (BOM)",
      to: "Delhi (DEL)",
      date: "20 Mar 2026",
      currentPrice: 5200,
      lowestPrice: 4800,
      active: true,
    },
    {
      id: 2,
      from: "Bengaluru (BLR)",
      to: "Goa (GOI)",
      date: "02 Apr 2026",
      currentPrice: 4100,
      lowestPrice: 3900,
      active: true,
    },
  ]);

  const toggleAlert = (id) => {
    setAlerts(
      alerts.map((a) =>
        a.id === id ? { ...a, active: !a.active } : a
      )
    );
  };

  return (
    <div className="price-alerts">
      <BackButton />
      {/* HEADER */}
      <header className="alerts-header">
        <h1>🔔 Price Alerts</h1>
        <p>Track flight prices and get notified when fares drop</p>
      </header>

      {/* CREATE ALERT */}
      <div className="create-alert">
        <h3>Create New Alert</h3>

        <div className="form-row">
          <input placeholder="From (City or Airport)" />
          <input placeholder="To (City or Airport)" />
          <input type="date" />
          <button>Create Alert</button>
        </div>
      </div>

      {/* ACTIVE ALERTS */}
      <section className="alerts-section">
        <h2>Your Alerts</h2>

        {alerts.length === 0 ? (
          <div className="empty">
            No price alerts yet
          </div>
        ) : (
          <div className="alerts-grid">
            {alerts.map((a) => (
              <div key={a.id} className="alert-card">
                <div className="alert-top">
                  <div className="route">
                    <span>{a.from}</span>
                    <span className="plane">✈️</span>
                    <span>{a.to}</span>
                  </div>

                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={a.active}
                      onChange={() => toggleAlert(a.id)}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="alert-meta">
                  <div>📅 {a.date}</div>
                  <div>💰 Current: ₹{a.currentPrice}</div>
                  <div className="low">
                    ⬇️ Lowest Seen: ₹{a.lowestPrice}
                  </div>
                </div>

                <div
                  className={`status ${
                    a.active ? "on" : "off"
                  }`}
                >
                  {a.active ? "Alert Active" : "Paused"}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <style>{`
        .price-alerts {
          padding: 50px 8%;
          min-height: 100vh;
          background: linear-gradient(180deg, #f4f7fb, #ffffff);
          font-family: "Poppins", sans-serif;
        }

        .alerts-header h1 {
          font-size: 2rem;
          margin-bottom: 6px;
        }

        .alerts-header p {
          color: #6b7280;
          margin-bottom: 35px;
        }

        .create-alert {
          background: #ffffff;
          padding: 24px;
          border-radius: 18px;
          box-shadow: 0 14px 35px rgba(0,0,0,0.08);
          margin-bottom: 45px;
        }

        .create-alert h3 {
          margin-bottom: 16px;
        }

        .form-row {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .form-row input {
          flex: 1;
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid #d1d5db;
        }

        .form-row button {
          background: #2563eb;
          color: #fff;
          border: none;
          padding: 12px 22px;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        .alerts-section h2 {
          margin-bottom: 18px;
          font-size: 1.4rem;
        }

        .alerts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 22px;
        }

        .alert-card {
          background: #fff;
          border-radius: 18px;
          padding: 20px;
          box-shadow: 0 14px 35px rgba(0,0,0,0.08);
          transition: transform 0.3s ease;
        }

        .alert-card:hover {
          transform: translateY(-6px);
        }

        .alert-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .route {
          font-weight: 600;
          font-size: 1rem;
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .plane {
          opacity: 0.6;
        }

        .alert-meta {
          font-size: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 6px;
          color: #374151;
          margin-bottom: 12px;
        }

        .low {
          color: #047857;
          font-weight: 600;
        }

        .status {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 20px;
          width: fit-content;
        }

        .status.on {
          background: #e6f9ef;
          color: #047857;
        }

        .status.off {
          background: #f1f5f9;
          color: #64748b;
        }

        .empty {
          background: #fff;
          padding: 40px;
          border-radius: 18px;
          text-align: center;
          color: #6b7280;
          box-shadow: 0 12px 28px rgba(0,0,0,0.06);
        }

        /* SWITCH */
        .switch {
          position: relative;
          display: inline-block;
          width: 42px;
          height: 22px;
        }

        .switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          inset: 0;
          background-color: #cbd5f5;
          transition: 0.4s;
          border-radius: 34px;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 16px;
          width: 16px;
          left: 4px;
          bottom: 3px;
          background-color: white;
          transition: 0.4s;
          border-radius: 50%;
        }

        input:checked + .slider {
          background-color: #2563eb;
        }

        input:checked + .slider:before {
          transform: translateX(18px);
        }
      `}</style>
    </div>
  );
};

export default PriceAlerts;
