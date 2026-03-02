// import React from 'react';
// import Navbar from './Navbar';
// import Footer from './Footer';

// const Checkout = () => {
//   return (
//     <div className="checkout-page">
//       <style>{`
//         .checkout-container {
//           max-width: 1100px;
//           margin: 40px auto;
//           padding: 0 20px;
//           display: grid;
//           grid-template-columns: 1.5fr 1fr;
//           gap: 30px;
//         }

//         .form-section {
//           background: white;
//           padding: 30px;
//           border-radius: 12px;
//           box-shadow: 0 4px 12px rgba(0,0,0,0.05);
//         }

//         .section-header {
//           border-bottom: 2px solid #f0f2f5;
//           padding-bottom: 15px;
//           margin-bottom: 25px;
//         }

//         .form-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 20px;
//         }

//         .input-box {
//           display: flex;
//           flex-direction: column;
//           gap: 8px;
//         }

//         .input-box label {
//           font-size: 13px;
//           font-weight: 600;
//           color: #5f6368;
//         }

//         .input-box input, .input-box select {
//           padding: 12px;
//           border: 1px solid #dadce0;
//           border-radius: 8px;
//           font-size: 15px;
//         }

//         /* Summary Sidebar */
//         .summary-card {
//           background: #1a73e8;
//           color: white;
//           padding: 30px;
//           border-radius: 12px;
//           height: fit-content;
//           position: sticky;
//           top: 100px;
//         }

//         .summary-item {
//           display: flex;
//           justify-content: space-between;
//           margin-bottom: 15px;
//           border-bottom: 1px solid rgba(255,255,255,0.2);
//           padding-bottom: 10px;
//         }

//         .total {
//           font-size: 22px;
//           font-weight: bold;
//           margin-top: 20px;
//           border: none;
//         }

//         .pay-btn {
//           width: 100%;
//           background: #ffffff;
//           color: #1a73e8;
//           border: none;
//           padding: 15px;
//           border-radius: 8px;
//           font-weight: bold;
//           font-size: 16px;
//           margin-top: 20px;
//           cursor: pointer;
//           transition: 0.3s;
//         }

//         .pay-btn:hover {
//           background: #f1f3f4;
//         }
//       `}</style>

//       <Navbar />

//       <div className="checkout-container">
//         {/* Left Side: Forms */}
//         <div className="form-section">
//           <div className="section-header">
//             <h2>Passenger Details</h2>
//           </div>
          
//           <form className="form-grid">
//             <div className="input-box">
//               <label>First Name</label>
//               <input type="text" placeholder="John" />
//             </div>
//             <div className="input-box">
//               <label>Last Name</label>
//               <input type="text" placeholder="Doe" />
//             </div>
//             <div className="input-box">
//               <label>Email Address</label>
//               <input type="email" placeholder="john@example.com" />
//             </div>
//             <div className="input-box">
//               <label>Phone Number</label>
//               <input type="tel" placeholder="+1 234 567 890" />
//             </div>
//             <div className="input-box">
//               <label>Passport Number</label>
//               <input type="text" placeholder="A1234567" />
//             </div>
//             <div className="input-box">
//               <label>Nationality</label>
//               <select>
//                 <option>United States</option>
//                 <option>India</option>
//                 <option>United Kingdom</option>
//               </select>
//             </div>
//           </form>

//           <div className="section-header" style={{marginTop: '40px'}}>
//             <h2>Payment Information</h2>
//           </div>
//           <div className="form-grid">
//             <div className="input-box" style={{gridColumn: 'span 2'}}>
//               <label>Card Number</label>
//               <input type="text" placeholder="0000 0000 0000 0000" />
//             </div>
//             <div className="input-box">
//               <label>Expiry Date</label>
//               <input type="text" placeholder="MM/YY" />
//             </div>
//             <div className="input-box">
//               <label>CVV</label>
//               <input type="password" placeholder="***" />
//             </div>
//           </div>
//         </div>

//         {/* Right Side: Booking Summary */}
//         <aside className="summary-card">
//           <h3 style={{marginBottom: '20px'}}>Flight Summary</h3>
//           <div className="summary-item">
//             <span>Flight</span>
//             <span>Sky High Air</span>
//           </div>
//           <div className="summary-item">
//             <span>Route</span>
//             <span>NYC → LDN</span>
//           </div>
//           <div className="summary-item">
//             <span>Base Fare</span>
//             <span>$299.00</span>
//           </div>
//           <div className="summary-item">
//             <span>Taxes & Fees</span>
//             <span>$45.50</span>
//           </div>
//           <div className="summary-item total">
//             <span>Total</span>
//             <span>$344.50</span>
//           </div>
//          <button 
//   className="pay-btn" 
//   type="button" 
//   onClick={() => window.location.href='/success'}
// >
//   Confirm & Pay
// </button>
//         </aside>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default Checkout;




import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Checkout = () => {
  return (
    <div className="checkout-page">
      <style>{`

      .checkout-page {
  min-height: 100vh;

  background:
    linear-gradient(
      rgba(0, 0, 0, 0.55),
      rgba(0, 0, 0, 0.55)
    ),
     url("https://samantha-brown.com/wp-content/uploads/2023/03/sunrise-flight.jpeg");
     
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

        .checkout-container {
          max-width: 1200px;
          margin: 60px auto;
          padding: 0 20px;
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 35px;
        }

        .form-section {
  background: #ffffff;
  padding: 28px;              /* reduced padding */
  border-radius: 14px;
  box-shadow: 0 12px 30px rgba(0,0,0,0.08);
}


        .section-header {
          border-bottom: 2px solid #eef1f6;
          padding-bottom: 14px;
          margin-bottom: 28px;
        }

        .section-header h2 {
          font-size: 22px;
          font-weight: 800;
          color: #202124;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .input-box {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .input-box label {
          font-size: 13px;
          font-weight: 600;
          color: #5f6368;
        }

      .input-box input,
.input-box select {
  padding: 11px 12px;         /* smaller inputs */
  font-size: 14px;
}


        .input-box input:focus,
        .input-box select:focus {
          outline: none;
          border-color: #1a73e8;
          box-shadow: 0 0 0 3px rgba(26,115,232,0.15);
        }

        /* SUMMARY */
      .summary-card {
  background: linear-gradient(135deg, #1a73e8, #0f4ec7);
  color: #ffffff;
  padding: 32px;
  border-radius: 18px;
  height: fit-content;

  /* FIX */
  position: relative;   /* remove sticky movement */
  box-shadow: 0 20px 45px rgba(26,115,232,0.45);
}


        .summary-card h3 {
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 22px;
        }

        .summary-item {
          display: flex;
          justify-content: space-between;
          margin-bottom: 14px;
          border-bottom: 1px solid rgba(255,255,255,0.25);
          padding-bottom: 10px;
          font-size: 15px;
        }

        .summary-item span:last-child {
          font-weight: 600;
        }

        .total {
          font-size: 22px;
          font-weight: 900;
          margin-top: 18px;
          border: none;
        }

        .pay-btn {
          width: 100%;
          background: #ffffff;
          color: #1a73e8;
          border: none;
          padding: 16px;
          border-radius: 12px;
          font-weight: 800;
          font-size: 17px;
          margin-top: 24px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .pay-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.25);
          background: #f1f3f4;
        }

        @media(max-width: 900px) {
          .checkout-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <Navbar />

      <div className="checkout-container">
        {/* LEFT : PASSENGER & PAYMENT */}
        <div className="form-section">
          <div className="section-header">
            <h2>Passenger Details</h2>
          </div>

          <form className="form-grid">
            <div className="input-box">
              <label>First Name</label>
              <input type="text" placeholder="John" />
            </div>
            <div className="input-box">
              <label>Last Name</label>
              <input type="text" placeholder="Doe" />
            </div>
            <div className="input-box">
              <label>Email Address</label>
              <input type="email" placeholder="john@example.com" />
            </div>
            <div className="input-box">
              <label>Phone Number</label>
              <input type="tel" placeholder="+1 234 567 890" />
            </div>
            <div className="input-box">
              <label>Passport Number</label>
              <input type="text" placeholder="A1234567" />
            </div>
            <div className="input-box">
              <label>Nationality</label>
              <select>
                <option>United States</option>
                <option>India</option>
                <option>United Kingdom</option>
              </select>
            </div>
          </form>

          <div className="section-header" style={{ marginTop: '45px' }}>
            <h2>Payment Information</h2>
          </div>

          <div className="form-grid">
            <div className="input-box" style={{ gridColumn: 'span 2' }}>
              <label>Card Number</label>
              <input type="text" placeholder="0000 0000 0000 0000" />
            </div>
            <div className="input-box">
              <label>Expiry Date</label>
              <input type="text" placeholder="MM/YY" />
            </div>
            <div className="input-box">
              <label>CVV</label>
              <input type="password" placeholder="***" />
            </div>
          </div>
        </div>

        {/* RIGHT : SUMMARY */}
       <aside className="summary-card">
  <h3>Flight Summary</h3>

  <div className="summary-item">
    <span>Airline</span>
    <span>Sky High Air</span>
  </div>

  <div className="summary-item">
    <span>Flight No</span>
    <span>SHA 482</span>
  </div>

  <div className="summary-item">
    <span>Route</span>
    <span>NYC → LDN</span>
  </div>

  <div className="summary-item">
    <span>Date</span>
    <span>24 Mar 2026</span>
  </div>

  <div className="summary-item">
    <span>Departure</span>
    <span>10:30 AM</span>
  </div>

  <div className="summary-item">
    <span>Arrival</span>
    <span>08:45 PM</span>
  </div>

  <div className="summary-item">
    <span>Cabin Class</span>
    <span>Economy</span>
  </div>

  <div className="summary-item">
    <span>Passengers</span>
    <span>1 Adult</span>
  </div>

  <div className="summary-item">
    <span>Base Fare</span>
    <span>$299.00</span>
  </div>

  <div className="summary-item">
    <span>Taxes & Fees</span>
    <span>$45.50</span>
  </div>

  <div className="summary-item total">
    <span>Total</span>
    <span>$344.50</span>
  </div>

  <button
    className="pay-btn"
    type="button"
    onClick={() => window.location.href = '/success'}
  >
    Confirm & Pay
  </button>
</aside>

      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
