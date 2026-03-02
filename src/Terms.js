// import React, { useState } from "react";

// const termsData = [
//   {
//     title: "Booking Policy",
//     content:
//       "All bookings are confirmed only after successful payment. We reserve the right to modify or cancel bookings if there are discrepancies. Please ensure all details are correct before confirming.",
//   },
//   {
//     title: "Cancellation & Refund",
//     content:
//       "Cancellations are subject to the policy applicable to each booking. Refunds, if any, will be processed within 5-7 business days. Non-refundable bookings cannot be canceled or modified.",
//   },
//   {
//     title: "Payment Terms",
//     content:
//       "We accept all major credit/debit cards, net banking, and UPI payments. Transactions are secured with SSL encryption. Payment information is never stored on our servers.",
//   },
//   {
//     title: "Privacy Policy",
//     content:
//       "We respect your privacy. Personal information collected is used solely for providing services and improving user experience. We do not share or sell your data to third parties.",
//   },
//   {
//     title: "Customer Support",
//     content:
//       "Our support team is available 24/7 to assist you with your bookings. Contact us via email, phone, or our live chat for any queries or issues.",
//   },
// ];

// const Terms = () => {
//   const [activeIndex, setActiveIndex] = useState(null);

//   const toggleIndex = (index) => {
//     setActiveIndex(activeIndex === index ? null : index);
//   };

//   return (
//     <div
//       className="terms-page"
//       style={{
//         maxWidth: "850px",
//         margin: "50px auto",
//         padding: "20px",
//         fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//         color: "#333",
//       }}
//     >
//       <h1
//         style={{
//           textAlign: "center",
//           fontSize: "2.8rem",
//           marginBottom: "15px",
//           color: "#1a1a1a",
//         }}
//       >
//         Terms & Conditions
//       </h1>
//       <p
//         style={{
//           textAlign: "center",
//           marginBottom: "35px",
//           fontSize: "1.1rem",
//           color: "#555",
//         }}
//       >
//         Please read these terms carefully before using our services
//       </p>

//       <div
//         className="terms-list"
//         style={{ display: "flex", flexDirection: "column", gap: "18px" }}
//       >
//         {termsData.map((item, index) => (
//           <div
//             key={index}
//             className={`term-card ${activeIndex === index ? "active" : ""}`}
//             style={{
//               borderRadius: "12px",
//               overflow: "hidden",
//               boxShadow:
//                 activeIndex === index
//                   ? "0 12px 30px rgba(0,0,0,0.15)"
//                   : "0 3px 12px rgba(0,0,0,0.05)",
//               transition: "all 0.5s ease",
//               cursor: "pointer",
//               background: "#fff",
//             }}
//           >
//             <div
//               onClick={() => toggleIndex(index)}
//               style={{
//                 padding: "18px 25px",
//                 fontWeight: "600",
//                 fontSize: "1.2rem",
//                 background: "#f5f5f5",
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 transition: "all 0.4s ease",
//               }}
//             >
//               {item.title}
//               <span
//                 style={{
//                   fontSize: "1.5rem",
//                   transform: activeIndex === index ? "rotate(180deg)" : "rotate(0deg)",
//                   transition: "all 0.3s ease",
//                 }}
//               >
//                 ▼
//               </span>
//             </div>
//             <div
//               style={{
//                 maxHeight: activeIndex === index ? "500px" : "0",
//                 overflow: "hidden",
//                 padding: activeIndex === index ? "20px 25px" : "0 25px",
//                 fontSize: "1rem",
//                 lineHeight: "1.6",
//                 color: "#444",
//                 background: "#fafafa",
//                 transition: "all 0.5s ease",
//               }}
//             >
//               {item.content}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Terms;














import React, { useState } from "react";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";
import BackButton from "./BackButton";

const termsData = [
  {
    title: "Booking Policy",
    content:
      "All bookings are confirmed only after successful payment. We reserve the right to modify or cancel bookings if there are discrepancies. Please ensure all details are correct before confirming.",
  },
  {
    title: "Cancellation & Refund",
    content:
      "Cancellations are subject to the policy applicable to each booking. Refunds, if any, will be processed within 5-7 business days. Non-refundable bookings cannot be canceled or modified.",
  },
  {
    title: "Payment Terms",
    content:
      "We accept all major credit/debit cards, net banking, and UPI payments. Transactions are secured with SSL encryption. Payment information is never stored on our servers.",
  },
  {
    title: "Privacy Policy",
    content:
      "We respect your privacy. Personal information collected is used solely for providing services and improving user experience. We do not share or sell your data to third parties.",
  },
  {
    title: "Customer Support",
    content:
      "Our support team is available 24/7 to assist you with your bookings. Contact us via email, phone, or our live chat for any queries or issues.",
  },
];

const Terms = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [search, setSearch] = useState("");

  const toggleIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const filteredTerms = termsData.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const highlightText = (text) => {
    if (!search) return text;
    const regex = new RegExp(`(${search})`, "gi");
    return text.split(regex).map((part, i) =>
      regex.test(part) ? (
        <mark key={i} style={{ background: "linear-gradient(90deg,#facc15,#2563eb)", color: "#000" }}>
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div
      className="terms-page"
      style={{
        maxWidth: "900px",
        margin: "60px auto",
        padding: "20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#333",
      }}
    >
      <BackButton />
      {/* Gradient Header */}
      <h1
        style={{
          textAlign: "center",
          fontSize: "3rem",
          marginBottom: "12px",
          background: "linear-gradient(90deg,#facc15,#2563eb)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontWeight: 900,
        }}
      >
        Terms & Conditions
      </h1>
      <p
        style={{
          textAlign: "center",
          marginBottom: "40px",
          fontSize: "1.1rem",
          color: "#555",
        }}
      >
        Please read these terms carefully before using our services
      </p>

      {/* Search Input with Glow */}
      <input
        type="text"
        placeholder="Search terms..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "16px 22px",
          marginBottom: "35px",
          borderRadius: "14px",
          border: "1px solid #ddd",
          fontSize: "1rem",
          boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
          transition: "all 0.3s ease",
          outline: "none",
        }}
        onFocus={(e) => (e.currentTarget.style.boxShadow = "0 0 15px rgba(38, 99, 235, 0.6)")}
        onBlur={(e) => (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)")}
      />

      {/* Terms List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        {filteredTerms.map((item, index) => (
          <div
            key={index}
            className={`term-card ${activeIndex === index ? "active" : ""}`}
            style={{
              borderRadius: "14px",
              overflow: "hidden",
              boxShadow:
                activeIndex === index
                  ? "0 16px 50px rgba(38,99,235,0.25)"
                  : "0 3px 12px rgba(0,0,0,0.05)",
              transition: "all 0.5s ease",
              cursor: "pointer",
              background: "#fff",
              transform: activeIndex === index ? "scale(1.02)" : "scale(1)",
            }}
          >
            {/* Header */}
            <div
              onClick={() => toggleIndex(index)}
              style={{
                padding: "18px 25px",
                fontWeight: "600",
                fontSize: "1.2rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "linear-gradient(90deg,#f9f9f9,#e9e9e9)",
                transition: "all 0.4s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <FaQuestionCircle
                  style={{
                    color: "#2563eb",
                    fontSize: "1.3rem",
                    transition: "all 0.4s ease",
                    transform: activeIndex === index ? "translateY(-2px) scale(1.2)" : "translateY(0) scale(1)",
                  }}
                />
                {highlightText(item.title)}
              </div>
              <FaChevronDown
                style={{
                  fontSize: "1.5rem",
                  transform: activeIndex === index ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "all 0.3s ease",
                  color: "#2563eb",
                }}
              />
            </div>

            {/* Content */}
            <div
              style={{
                maxHeight: activeIndex === index ? "500px" : "0",
                overflow: "hidden",
                padding: activeIndex === index ? "20px 25px" : "0 25px",
                fontSize: "1rem",
                lineHeight: "1.7",
                color: "#444",
                background: "#fafafa",
                transition: "all 0.5s ease",
              }}
            >
              {item.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Terms;
