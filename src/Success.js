import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import BackButton from './BackButton';

const Success = () => {
  return (
    <div className="success-page">
      <style>{`
        .success-wrapper {
          max-width: 800px;
          margin: 60px auto;
          padding: 0 20px;
          text-align: center;
        }

        .success-card {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          border-top: 8px solid #27ae60;
        }

        .icon-box {
          width: 80px;
          height: 80px;
          background: #eafaf1;
          color: #27ae60;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 40px;
          margin: 0 auto 20px;
        }

        .ticket-box {
          background: #f8f9fa;
          border: 2px dashed #dadce0;
          border-radius: 12px;
          padding: 30px;
          margin-top: 30px;
          text-align: left;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          position: relative;
        }

        .ticket-item label {
          display: block;
          font-size: 12px;
          color: #70757a;
          text-transform: uppercase;
          font-weight: bold;
          margin-bottom: 5px;
        }

        .ticket-item span {
          font-size: 18px;
          font-weight: bold;
          color: #202124;
        }

        .barcode {
          grid-column: span 2;
          height: 60px;
          background: repeating-linear-gradient(90deg, #000, #000 2px, #fff 2px, #fff 4px);
          margin-top: 20px;
          opacity: 0.7;
        }

        .btn-group {
          margin-top: 40px;
          display: flex;
          gap: 20px;
          justify-content: center;
        }

        .btn-print {
          background: #1a73e8;
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 8px;
          font-weight: bold;
          cursor: pointer;
        }

        .btn-home {
          background: white;
          border: 1px solid #dadce0;
          padding: 12px 30px;
          border-radius: 8px;
          font-weight: bold;
          cursor: pointer;
        }
      `}</style>

      <Navbar />
      <BackButton />

      <div className="success-wrapper">
        <div className="success-card">
          <div className="icon-box">✓</div>
          <h1 style={{color: '#202124'}}>Booking Confirmed!</h1>
          <p style={{color: '#70757a'}}>Thank you for choosing SkyBooker. Your ticket has been sent to your email.</p>

          <div className="ticket-box">
            <div className="ticket-item">
              <label>Passenger</label>
              <span>John Doe</span>
            </div>
            <div className="ticket-item">
              <label>Flight No</label>
              <span>SB-204</span>
            </div>
            <div className="ticket-item">
              <label>From</label>
              <span>New York (JFK)</span>
            </div>
            <div className="ticket-item">
              <label>To</label>
              <span>London (LHR)</span>
            </div>
            <div className="ticket-item">
              <label>Date</label>
              <span>Oct 24, 2024</span>
            </div>
            <div className="ticket-item">
              <label>Gate</label>
              <span>B-12</span>
            </div>
            <div className="barcode"></div>
          </div>

          <div className="btn-group">
            <button className="btn-print" onClick={() => window.print()}>Download Ticket PDF</button>
            <button className="btn-home" onClick={() => window.location.href='/'}>Back to Home</button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Success;