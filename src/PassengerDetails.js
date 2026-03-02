// import React, { useState } from "react";
// import { useLocation } from "react-router-dom";
// import Navbar from "./Navbar";

// const PassengerDetails = () => {
//   const location = useLocation();
//   const selectedSeats = location.state?.selectedSeats || {};

//   const seatArray = Object.entries(selectedSeats);

//   const [passengers, setPassengers] = useState(
//     seatArray.map(([seatId, seatData]) => ({
//       seatId,
//       cabin: seatData.cabin,
//       // Personal Info
//       firstName: "",
//       middleName: "",
//       lastName: "",
//       gender: "",
//       dateOfBirth: "",
//       nationality: "",
//       // Passport / ID
//       passportNumber: "",
//       passportExpiry: "",
//       passportCountry: "",
//       // Contact
//       email: "",
//       phone: "",
//       address: "",
//       city: "",
//       state: "",
//       country: "",
//       zipCode: "",
//       // Travel Preferences
//       mealPreference: "",
//       specialAssistance: "",
//       seatPreference: "",
//       frequentFlyerNumber: "",
//       loyaltyProgram: "",
//       // Emergency Contact
//       emergencyContactName: "",
//       emergencyContactRelation: "",
//       emergencyContactPhone: "",
//       emergencyContactEmail: "",
//       // UI state
//       expanded: true,
//     }))
//   );

//   const handleChange = (index, field, value) => {
//     const updated = [...passengers];
//     updated[index][field] = value;
//     setPassengers(updated);
//   };

//   const toggleExpand = (index) => {
//     const updated = [...passengers];
//     updated[index].expanded = !updated[index].expanded;
//     setPassengers(updated);
//   };

//   const handleSubmit = () => {
//     console.log("Passenger Data:", passengers);
//     alert("Passenger info submitted! Check console.");
//   };

//   if (seatArray.length === 0) {
//     return <div style={{ padding: "20px" }}>Please select seats first!</div>;
//   }

//   return (
//     <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
//       <Navbar />
//       <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Passenger Details</h2>

//       {seatArray.map(([seatId, seatData], index) => (
//         <div
//           key={seatId}
//           style={{
//             marginBottom: "20px",
//             borderRadius: "10px",
//             boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//             background: "#fff",
//             overflow: "hidden",
//           }}
//         >
//           {/* Header */}
//           <div
//             onClick={() => toggleExpand(index)}
//             style={{
//               padding: "15px",
//               background: "#1a73e8",
//               color: "#fff",
//               cursor: "pointer",
//               fontWeight: "600",
//               display: "flex",
//               justifyContent: "space-between",
//             }}
//           >
//             <span>
//               {seatData.passenger} • Seat: {seatId} ({seatData.cabin})
//             </span>
//             <span>{passengers[index].expanded ? "▲" : "▼"}</span>
//           </div>

//           {/* Body */}
//           {passengers[index].expanded && (
//             <div style={{ padding: "15px" }}>
//               {/* Personal Info */}
//               <h4 style={styles.sectionTitle}>Personal Information</h4>
//               <div style={styles.row}>
//                 <input
//                   placeholder="First Name"
//                   value={passengers[index].firstName}
//                   onChange={(e) => handleChange(index, "firstName", e.target.value)}
//                   style={styles.input}
//                 />
//                 <input
//                   placeholder="Middle Name"
//                   value={passengers[index].middleName}
//                   onChange={(e) => handleChange(index, "middleName", e.target.value)}
//                   style={styles.input}
//                 />
//               </div>
//               <div style={styles.row}>
//                 <input
//                   placeholder="Last Name"
//                   value={passengers[index].lastName}
//                   onChange={(e) => handleChange(index, "lastName", e.target.value)}
//                   style={styles.input}
//                 />
//                 <input
//                   placeholder="Gender"
//                   value={passengers[index].gender}
//                   onChange={(e) => handleChange(index, "gender", e.target.value)}
//                   style={styles.input}
//                 />
//               </div>
//               <div style={styles.row}>
//                 <input
//                   type="date"
//                   placeholder="Date of Birth"
//                   value={passengers[index].dateOfBirth}
//                   onChange={(e) => handleChange(index, "dateOfBirth", e.target.value)}
//                   style={styles.input}
//                 />
//                 <input
//                   placeholder="Nationality"
//                   value={passengers[index].nationality}
//                   onChange={(e) => handleChange(index, "nationality", e.target.value)}
//                   style={styles.input}
//                 />
//               </div>

//               {/* Passport */}
//               <h4 style={styles.sectionTitle}>Passport / ID</h4>
//               <div style={styles.row}>
//                 <input
//                   placeholder="Passport Number"
//                   value={passengers[index].passportNumber}
//                   onChange={(e) => handleChange(index, "passportNumber", e.target.value)}
//                   style={styles.input}
//                 />
//                 <input
//                   type="date"
//                   placeholder="Passport Expiry"
//                   value={passengers[index].passportExpiry}
//                   onChange={(e) => handleChange(index, "passportExpiry", e.target.value)}
//                   style={styles.input}
//                 />
//               </div>
//               <input
//                 placeholder="Passport Country"
//                 value={passengers[index].passportCountry}
//                 onChange={(e) => handleChange(index, "passportCountry", e.target.value)}
//                 style={styles.input}
//               />

//               {/* Contact */}
//               <h4 style={styles.sectionTitle}>Contact Information</h4>
//               <div style={styles.row}>
//                 <input
//                   placeholder="Email"
//                   value={passengers[index].email}
//                   onChange={(e) => handleChange(index, "email", e.target.value)}
//                   style={styles.input}
//                 />
//                 <input
//                   placeholder="Phone"
//                   value={passengers[index].phone}
//                   onChange={(e) => handleChange(index, "phone", e.target.value)}
//                   style={styles.input}
//                 />
//               </div>
//               <input
//                 placeholder="Address"
//                 value={passengers[index].address}
//                 onChange={(e) => handleChange(index, "address", e.target.value)}
//                 style={styles.input}
//               />
//               <div style={styles.row}>
//                 <input
//                   placeholder="City"
//                   value={passengers[index].city}
//                   onChange={(e) => handleChange(index, "city", e.target.value)}
//                   style={styles.input}
//                 />
//                 <input
//                   placeholder="State"
//                   value={passengers[index].state}
//                   onChange={(e) => handleChange(index, "state", e.target.value)}
//                   style={styles.input}
//                 />
//               </div>
//               <div style={styles.row}>
//                 <input
//                   placeholder="Country"
//                   value={passengers[index].country}
//                   onChange={(e) => handleChange(index, "country", e.target.value)}
//                   style={styles.input}
//                 />
//                 <input
//                   placeholder="ZIP / Postal Code"
//                   value={passengers[index].zipCode}
//                   onChange={(e) => handleChange(index, "zipCode", e.target.value)}
//                   style={styles.input}
//                 />
//               </div>

//               {/* Travel Preferences */}
//               <h4 style={styles.sectionTitle}>Travel Preferences</h4>
//               <div style={styles.row}>
//                 <input
//                   placeholder="Meal Preference"
//                   value={passengers[index].mealPreference}
//                   onChange={(e) => handleChange(index, "mealPreference", e.target.value)}
//                   style={styles.input}
//                 />
//                 <input
//                   placeholder="Special Assistance"
//                   value={passengers[index].specialAssistance}
//                   onChange={(e) => handleChange(index, "specialAssistance", e.target.value)}
//                   style={styles.input}
//                 />
//               </div>
//               <div style={styles.row}>
//                 <input
//                   placeholder="Seat Preference"
//                   value={passengers[index].seatPreference}
//                   onChange={(e) => handleChange(index, "seatPreference", e.target.value)}
//                   style={styles.input}
//                 />
//                 <input
//                   placeholder="Frequent Flyer Number"
//                   value={passengers[index].frequentFlyerNumber}
//                   onChange={(e) => handleChange(index, "frequentFlyerNumber", e.target.value)}
//                   style={styles.input}
//                 />
//               </div>
//               <input
//                 placeholder="Loyalty Program"
//                 value={passengers[index].loyaltyProgram}
//                 onChange={(e) => handleChange(index, "loyaltyProgram", e.target.value)}
//                 style={styles.input}
//               />

//               {/* Emergency Contact */}
//               <h4 style={styles.sectionTitle}>Emergency Contact</h4>
//               <div style={styles.row}>
//                 <input
//                   placeholder="Name"
//                   value={passengers[index].emergencyContactName}
//                   onChange={(e) => handleChange(index, "emergencyContactName", e.target.value)}
//                   style={styles.input}
//                 />
//                 <input
//                   placeholder="Relation"
//                   value={passengers[index].emergencyContactRelation}
//                   onChange={(e) => handleChange(index, "emergencyContactRelation", e.target.value)}
//                   style={styles.input}
//                 />
//               </div>
//               <div style={styles.row}>
//                 <input
//                   placeholder="Phone"
//                   value={passengers[index].emergencyContactPhone}
//                   onChange={(e) => handleChange(index, "emergencyContactPhone", e.target.value)}
//                   style={styles.input}
//                 />
//                 <input
//                   placeholder="Email"
//                   value={passengers[index].emergencyContactEmail}
//                   onChange={(e) => handleChange(index, "emergencyContactEmail", e.target.value)}
//                   style={styles.input}
//                 />
//               </div>
//             </div>
//           )}
//         </div>
//       ))}

//       {/* Submit */}
//       <div style={{ textAlign: "center", marginTop: "20px" }}>
//         <button
//           onClick={handleSubmit}
//           style={{
//             padding: "12px 25px",
//             fontSize: "16px",
//             background: "#1a73e8",
//             color: "#fff",
//             border: "none",
//             borderRadius: "8px",
//             cursor: "pointer",
//           }}
//         >
//           Submit All Passenger Info
//         </button>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   sectionTitle: {
//     margin: "10px 0 5px",
//     fontWeight: "600",
//     color: "#1a73e8",
//   },
//   input: {
//     display: "block",
//     width: "100%",
//     padding: "8px 10px",
//     margin: "5px 0",
//     borderRadius: "6px",
//     border: "1px solid #ccc",
//   },
//   row: {
//     display: "flex",
//     gap: "10px",
//     flexWrap: "wrap",
//   },
// };

// export default PassengerDetails;














// import React, { useState, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import Navbar from "./Navbar";
// import BackButton from "./BackButton";



// <style>
// {`
//   input:focus, select:focus {
//     border-color: #1a73e8;
//     box-shadow: 0 0 0 4px rgba(26,115,232,0.15);
//     background: #ffffff;
//   }

//   input::placeholder {
//     color: #9aa6c0;
//   }
// `}
// </style>


// const PassengerDetails = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//  // ✅ READ STATE CORRECTLY
// const seatArray = location.state?.seats || [];
// const fromSeatSelection = location.state?.fromSeatSelection || false;

// useEffect(() => {
//   if (!fromSeatSelection || seatArray.length === 0) {
//     navigate("/seats");
//   }
// }, [fromSeatSelection, seatArray, navigate]);


//   const [passengers, setPassengers] = useState(
//     seatArray.map(([seatId, seatData]) => ({
//       seatId,
//       cabin: seatData.cabin,
//       passengerType: seatData.passenger,
//       firstName: "",
//       lastName: "",
//       gender: "",
//       dateOfBirth: "",
//       nationality: "",
//       passportNumber: "",
//       email: "",
//       phone: "",
//       expanded: true,
//     }))
//   );

//   const handleChange = (index, field, value) => {
//     const updated = [...passengers];
//     updated[index][field] = value;
//     setPassengers(updated);
//   };

//   const toggleExpand = (index) => {
//     const updated = [...passengers];
//     updated[index].expanded = !updated[index].expanded;
//     setPassengers(updated);
//   };

//   const handleSubmit = () => {
//     console.log("Passenger Data:", passengers);
//     alert("Passenger details saved successfully ✅");
//     // next step → payment page
//     // navigate("/payment", { state: { passengers } });
//   };

//   if (seatArray.length === 0) return null;

//   return (
//     <>
//       <Navbar />
//       <BackButton />
//       <div style={styles.container}>
//         <h2 style={styles.title}>Passenger Details</h2>

//         {seatArray.map(([seatId, seatData], index) => (
//           <div key={seatId} style={styles.card}>
//             {/* Header */}
//             <div
//               onClick={() => toggleExpand(index)}
//               style={styles.header}
//             >
//               <span>
//                 {seatData.passenger} • Seat {seatId} ({seatData.cabin})
//               </span>
//               <span>{passengers[index].expanded ? "▲" : "▼"}</span>
//             </div>

//            {passengers[index].expanded && (
//   <div style={styles.formBody}>

//     {/* PERSONAL INFO */}
//     <div style={styles.card}>
//       <h4 style={styles.sectionTitle}>Personal Details</h4>

//       <div style={styles.grid3}>
//         <input placeholder="First Name" style={styles.input}
//           value={passengers[index].firstName}
//           onChange={(e) => handleChange(index, "firstName", e.target.value)}
//         />
//         <input placeholder="Middle Name" style={styles.input}
//           value={passengers[index].middleName}
//           onChange={(e) => handleChange(index, "middleName", e.target.value)}
//         />
//         <input placeholder="Last Name" style={styles.input}
//           value={passengers[index].lastName}
//           onChange={(e) => handleChange(index, "lastName", e.target.value)}
//         />
//       </div>

//       <div style={styles.grid3}>
//         <select style={styles.input}
//           value={passengers[index].gender}
//           onChange={(e) => handleChange(index, "gender", e.target.value)}
//         >
//           <option value="">Gender</option>
//           <option>Male</option>
//           <option>Female</option>
//           <option>Other</option>
//         </select>

//         <input type="date" style={styles.input}
//           value={passengers[index].dateOfBirth}
//           onChange={(e) => handleChange(index, "dateOfBirth", e.target.value)}
//         />

//         <input placeholder="Nationality" style={styles.input}
//           value={passengers[index].nationality}
//           onChange={(e) => handleChange(index, "nationality", e.target.value)}
//         />
//       </div>
//     </div>

//     {/* PASSPORT */}
//     <div style={styles.card}>
//       <h4 style={styles.sectionTitle}>Passport / ID</h4>

//       <div style={styles.grid3}>
//         <input placeholder="Passport Number" style={styles.input}
//           value={passengers[index].passportNumber}
//           onChange={(e) => handleChange(index, "passportNumber", e.target.value)}
//         />
//         <input type="date" style={styles.input}
//           value={passengers[index].passportExpiry}
//           onChange={(e) => handleChange(index, "passportExpiry", e.target.value)}
//         />
//         <input placeholder="Issuing Country" style={styles.input}
//           value={passengers[index].passportCountry}
//           onChange={(e) => handleChange(index, "passportCountry", e.target.value)}
//         />
//       </div>
//     </div>

//     {/* CONTACT */}
//     <div style={styles.card}>
//       <h4 style={styles.sectionTitle}>Contact Information</h4>

//       <div style={styles.grid2}>
//         <input placeholder="Email Address" style={styles.input}
//           value={passengers[index].email}
//           onChange={(e) => handleChange(index, "email", e.target.value)}
//         />
//         <input placeholder="Mobile Number" style={styles.input}
//           value={passengers[index].phone}
//           onChange={(e) => handleChange(index, "phone", e.target.value)}
//         />
//       </div>

//       <input placeholder="Full Address" style={styles.input}
//         value={passengers[index].address}
//         onChange={(e) => handleChange(index, "address", e.target.value)}
//       />

//       <div style={styles.grid3}>
//         <input placeholder="City" style={styles.input}
//           value={passengers[index].city}
//           onChange={(e) => handleChange(index, "city", e.target.value)}
//         />
//         <input placeholder="State" style={styles.input}
//           value={passengers[index].state}
//           onChange={(e) => handleChange(index, "state", e.target.value)}
//         />
//         <input placeholder="ZIP Code" style={styles.input}
//           value={passengers[index].zipCode}
//           onChange={(e) => handleChange(index, "zipCode", e.target.value)}
//         />
//       </div>
//     </div>

//     {/* TRAVEL PREF */}
//     <div style={styles.card}>
//       <h4 style={styles.sectionTitle}>Travel Preferences</h4>

//       <div style={styles.grid3}>
//         <select style={styles.input}
//           value={passengers[index].mealPreference}
//           onChange={(e) => handleChange(index, "mealPreference", e.target.value)}
//         >
//           <option value="">Meal Preference</option>
//           <option>Vegetarian</option>
//           <option>Non-Vegetarian</option>
//           <option>Vegan</option>
//           <option>Jain</option>
//         </select>

//         <input placeholder="Special Assistance" style={styles.input}
//           value={passengers[index].specialAssistance}
//           onChange={(e) => handleChange(index, "specialAssistance", e.target.value)}
//         />

//         <input placeholder="Frequent Flyer No." style={styles.input}
//           value={passengers[index].frequentFlyerNumber}
//           onChange={(e) => handleChange(index, "frequentFlyerNumber", e.target.value)}
//         />
//       </div>
//     </div>

//     {/* EMERGENCY */}
//     <div style={styles.card}>
//       <h4 style={styles.sectionTitle}>Emergency Contact</h4>

//       <div style={styles.grid3}>
//         <input placeholder="Contact Name" style={styles.input}
//           value={passengers[index].emergencyContactName}
//           onChange={(e) => handleChange(index, "emergencyContactName", e.target.value)}
//         />
//         <input placeholder="Relation" style={styles.input}
//           value={passengers[index].emergencyContactRelation}
//           onChange={(e) => handleChange(index, "emergencyContactRelation", e.target.value)}
//         />
//         <input placeholder="Phone Number" style={styles.input}
//           value={passengers[index].emergencyContactPhone}
//           onChange={(e) => handleChange(index, "emergencyContactPhone", e.target.value)}
//         />
//       </div>
//     </div>

//   </div>
// )}

//           </div>
//         ))}

//         <div style={{ textAlign: "center", marginTop: 30 }}>
//          <button
//   style={styles.btn}
//   onClick={() =>
//     navigate("/paymentpage", {
//       state: {
//         seats: seats,
//         passengers: passengers,
//         totalFare: location.state?.totalFare || 0,
//       },
//     })
//   }
// >
//   Continue to Payment
// </button>

//         </div>
//       </div>
//     </>
//   );
// };

// const styles = {

//  container: {
//     maxWidth: 980,
//     margin: "60px auto",
//     padding: "0 24px",
//     fontFamily: "'Poppins', sans-serif",
//     color: "#1f2937",
//   },

//   title: {
//     textAlign: "center",
//     marginBottom: 50,
//     fontSize: 32,
//     fontWeight: 900,
//     letterSpacing: "-0.5px",
//     color: "#0f172a",
//   },

//   /* Passenger wrapper card */
//   card: {
//     background: "rgba(255, 255, 255, 0.95)",
//     borderRadius: 22,
//     marginBottom: 30,
//     boxShadow: "0 25px 60px rgba(26,115,232,0.12)",
//     backdropFilter: "blur(12px)",
//     border: "1px solid rgba(26,115,232,0.15)",
//     overflow: "hidden",
//     transition: "transform 0.3s ease, box-shadow 0.3s ease",
//   },

//   cardHover: {
//     transform: "translateY(-6px)",
//     boxShadow: "0 30px 80px rgba(26,115,232,0.18)",
//   },

//   /* Passenger header */
//   header: {
//     padding: "22px 26px",
//     background: "linear-gradient(135deg, #1a73e8, #4285f4)",
//     color: "#fff",
//     fontWeight: 700,
//     fontSize: 17,
//     cursor: "pointer",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     borderBottomLeftRadius: 22,
//     borderBottomRightRadius: 22,
//     boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
//   },

//   /* Form background */
//   formBody: {
//     padding: "30px",
//     background: "linear-gradient(180deg, #f6f8ff 0%, #ffffff 100%)",
//   },

//   /* Section card inside form */
//   sectionCard: {
//     background: "#ffffff",
//     padding: "26px",
//     borderRadius: 20,
//     marginBottom: 26,
//     boxShadow: "0 15px 40px rgba(26,115,232,0.08)",
//     border: "1px solid rgba(26,115,232,0.1)",
//     transition: "all 0.3s ease",
//   },

//   sectionTitle: {
//     marginBottom: 20,
//     fontSize: 16,
//     fontWeight: 800,
//     color: "#1a73e8",
//     letterSpacing: "0.5px",
//   },

//   grid2: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr",
//     gap: 20,
//   },

//   grid3: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr 1fr",
//     gap: 20,
//   },

//   input: {
//     width: "100%",
//     padding: "16px 20px",
//     borderRadius: 16,
//     border: "1px solid #d6e0f0",
//     fontSize: 15,
//     background: "rgba(251,253,255,0.9)",
//     transition: "all 0.3s ease",
//     outline: "none",
//     color: "#0f172a",
//   },

//   inputFocus: {
//     borderColor: "#1a73e8",
//     boxShadow: "0 0 12px rgba(26,115,232,0.25)",
//   },

//   btn: {
//     padding: "18px 38px",
//     background: "linear-gradient(135deg, #1a73e8, #4285f4)",
//     color: "#fff",
//     border: "none",
//     borderRadius: 18,
//     fontSize: 17,
//     fontWeight: 800,
//     cursor: "pointer",
//     boxShadow: "0 16px 40px rgba(26,115,232,0.35)",
//     transition: "all 0.3s ease",
//   },

//   btnHover: {
//     transform: "translateY(-3px)",
//     boxShadow: "0 20px 50px rgba(26,115,232,0.42)",
//   },


// };
 

// export default PassengerDetails;
















import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import BackButton from "./BackButton";

const PassengerDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ READ STATE SAFELY
  const seatArray = location.state?.seats || [];
  const totalFare = location.state?.totalFare || 0;

  // ✅ PROTECT FLOW (prevents direct access)
  useEffect(() => {
    if (seatArray.length === 0) {
      navigate("/seats");
    }
  }, [seatArray, navigate]);

  // ✅ INIT PASSENGERS FROM SEATS
  const [passengers, setPassengers] = useState(
    seatArray.map((seatId) => ({
      seatId,
      firstName: "",
      middleName: "",
      lastName: "",
      gender: "",
      dateOfBirth: "",
      nationality: "",
      passportNumber: "",
      passportExpiry: "",
      passportCountry: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      mealPreference: "",
      specialAssistance: "",
      frequentFlyerNumber: "",
      emergencyContactName: "",
      emergencyContactRelation: "",
      emergencyContactPhone: "",
      expanded: true,
    }))
  );

  const handleChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const toggleExpand = (index) => {
    const updated = [...passengers];
    updated[index].expanded = !updated[index].expanded;
    setPassengers(updated);
  };

  if (seatArray.length === 0) return null;

  return (
    <>
      <Navbar />
      <BackButton />

      <div style={styles.container}>
        <h2 style={styles.title}>Passenger Details</h2>

        {seatArray.map((seatId, index) => (
          <div key={seatId} style={styles.card}>
            
            {/* HEADER */}
            <div onClick={() => toggleExpand(index)} style={styles.header}>
              <span>Seat {seatId}</span>
              <span>{passengers[index].expanded ? "▲" : "▼"}</span>
            </div>

            {/* FORM */}
            {passengers[index].expanded && (
              <div style={styles.formBody}>
                
                <div style={styles.grid3}>
                  <input placeholder="First Name" style={styles.input}
                    value={passengers[index].firstName}
                    onChange={(e)=>handleChange(index,"firstName",e.target.value)}
                  />
                  <input placeholder="Middle Name" style={styles.input}
                    value={passengers[index].middleName}
                    onChange={(e)=>handleChange(index,"middleName",e.target.value)}
                  />
                  <input placeholder="Last Name" style={styles.input}
                    value={passengers[index].lastName}
                    onChange={(e)=>handleChange(index,"lastName",e.target.value)}
                  />
                </div>

                <div style={styles.grid3}>
                  <select style={styles.input}
                    value={passengers[index].gender}
                    onChange={(e)=>handleChange(index,"gender",e.target.value)}
                  >
                    <option value="">Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>

                  <input type="date" style={styles.input}
                    value={passengers[index].dateOfBirth}
                    onChange={(e)=>handleChange(index,"dateOfBirth",e.target.value)}
                  />

                  <input placeholder="Nationality" style={styles.input}
                    value={passengers[index].nationality}
                    onChange={(e)=>handleChange(index,"nationality",e.target.value)}
                  />
                </div>

                <div style={styles.grid2}>
                  <input placeholder="Email" style={styles.input}
                    value={passengers[index].email}
                    onChange={(e)=>handleChange(index,"email",e.target.value)}
                  />
                  <input placeholder="Phone" style={styles.input}
                    value={passengers[index].phone}
                    onChange={(e)=>handleChange(index,"phone",e.target.value)}
                  />
                </div>

              </div>
            )}
          </div>
        ))}

        <div style={{ textAlign: "center", marginTop: 40 }}>
          <button
            style={styles.btn}
            onClick={() =>
              navigate("/paymentpage", {
                state: {
                  seats: seatArray,
                  passengers: passengers,
                  totalFare: totalFare,
                },
              })
            }
          >
            Continue to Payment
          </button>
        </div>
      </div>
    </>
  );
};

const styles = {
  container:{maxWidth:980,margin:"60px auto",padding:"0 24px",fontFamily:"Poppins, sans-serif"},
  title:{textAlign:"center",marginBottom:40,fontSize:30,fontWeight:800},
  card:{background:"#fff",borderRadius:20,marginBottom:25,boxShadow:"0 10px 40px rgba(0,0,0,0.08)",overflow:"hidden"},
  header:{padding:"20px",background:"#1a73e8",color:"#fff",fontWeight:700,cursor:"pointer",display:"flex",justifyContent:"space-between"},
  formBody:{padding:25,background:"#f6f8ff"},
  grid2:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16},
  grid3:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16},
  input:{padding:"14px",borderRadius:12,border:"1px solid #d6e0f0",fontSize:14,width:"100%"},
  btn:{padding:"16px 38px",background:"#1a73e8",color:"#fff",border:"none",borderRadius:14,fontWeight:700,cursor:"pointer"}
};

export default PassengerDetails;
