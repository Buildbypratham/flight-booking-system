import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "./BackButton";

const MultiCityFlight = () => {
  const navigate = useNavigate();

  const [flights, setFlights] = useState([
    { from: "", to: "", date: "" },
  ]);

  const addFlight = () => {
    setFlights([...flights, { from: "", to: "", date: "" }]);
  };

  const removeFlight = (index) => {
    setFlights(flights.filter((_, i) => i !== index));
  };

  const handleChange = (index, field, value) => {
    const updated = [...flights];
    updated[index][field] = value;
    setFlights(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/results", {
      state: { type: "multi-city", flights },
    });
  };

  return (
    
    <div className="mc-wrapper">
      <div className="mc-card">
        <BackButton />
        <h2 className="mc-title">Plan a Multi-City Journey ✈️</h2>
        <p className="mc-subtitle">
          Book complex trips with ease — add multiple destinations seamlessly
        </p>
        

        <form onSubmit={handleSubmit}>
          {flights.map((flight, index) => (
            <div key={index} className="segment-card">
              <div className="segment-header">
                <span>Trip {index + 1}</span>
                {flights.length > 1 && (
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => removeFlight(index)}
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="segment-grid">
                <div className="field">
                  <label>From</label>
                  <input
                    value={flight.from}
                    onChange={(e) =>
                      handleChange(index, "from", e.target.value)
                    }
                    placeholder="City or Airport"
                    required
                  />
                </div>

                <div className="field">
                  <label>To</label>
                  <input
                    value={flight.to}
                    onChange={(e) =>
                      handleChange(index, "to", e.target.value)
                    }
                    placeholder="City or Airport"
                    required
                  />
                </div>

                <div className="field">
                  <label>Departure</label>
                  <input
                    type="date"
                    value={flight.date}
                    onChange={(e) =>
                      handleChange(index, "date", e.target.value)
                    }
                    required
                  />
                </div>
              </div>
            </div>
          ))}

          <div className="actions">
            <button type="button" className="add-btn" onClick={addFlight}>
              + Add another city
            </button>

            <button type="submit" className="search-btn">
              Search Flights →
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .mc-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
          padding: 20px;
        }

        .mc-card {
          background: #ffffff;
          max-width: 900px;
          width: 100%;
          padding: 30px;
          border-radius: 18px;
          box-shadow: 0 30px 60px rgba(0,0,0,0.25);
        }

        .mc-title {
          font-size: 26px;
          font-weight: 800;
          color: #0b1c3f;
        }

        .mc-subtitle {
          color: #6b7a90;
          margin-bottom: 30px;
        }

        .segment-card {
          background: #f7faff;
          border-radius: 14px;
          padding: 18px;
          margin-bottom: 18px;
          box-shadow: 0 8px 22px rgba(0,0,0,0.08);
        }

        .segment-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 700;
          color: #1a73e8;
          margin-bottom: 14px;
        }

        .segment-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 14px;
        }

        .field {
          display: flex;
          flex-direction: column;
        }

        .field label {
          font-size: 13px;
          color: #5f6f8a;
          margin-bottom: 4px;
        }

        .field input {
          padding: 14px;
          border-radius: 10px;
          border: 1px solid #d0d7e2;
          font-size: 14px;
          transition: all 0.3s ease;
        }

        .field input:focus {
          outline: none;
          border-color: #1a73e8;
          box-shadow: 0 0 0 3px rgba(26,115,232,0.15);
        }

        .remove-btn {
          background: transparent;
          border: none;
          font-size: 18px;
          color: #ff4d4f;
          cursor: pointer;
        }

        .actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 25px;
          flex-wrap: wrap;
          gap: 14px;
        }

        .add-btn {
          background: #eef3ff;
          color: #1a73e8;
          border: none;
          padding: 12px 18px;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
        }

        .search-btn {
          background: linear-gradient(135deg, #1a73e8, #0047ff);
          color: #fff;
          border: none;
          padding: 16px 34px;
          border-radius: 14px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 15px 30px rgba(26,115,232,0.35);
        }

        @media (max-width: 768px) {
          .segment-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default MultiCityFlight;
