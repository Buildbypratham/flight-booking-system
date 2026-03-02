// import React, { useState } from "react";

// const privacyData = [
//   {
//     title: "Personal Information",
//     content:
//       "We collect personal information such as name, email, and phone number when you make a booking or contact us. This information is used solely to provide and improve our services.",
//   },
//   {
//     title: "Data Usage",
//     content:
//       "Your data is used to process bookings, send notifications, provide customer support, and improve user experience. We do not sell your personal information to third parties.",
//   },
//   {
//     title: "Cookies & Tracking",
//     content:
//       "Our website may use cookies and similar technologies to enhance your experience, analyze traffic, and remember preferences. You can manage cookies via your browser settings.",
//   },
//   {
//     title: "Third-Party Services",
//     content:
//       "We may share limited information with trusted service providers who assist in booking, payment processing, or customer support. All third-party providers are required to protect your data.",
//   },
//   {
//     title: "Security Measures",
//     content:
//       "We implement strict security measures including SSL encryption, secure payment gateways, and regular system audits to protect your information from unauthorized access.",
//   },
//   {
//     title: "Your Rights",
//     content:
//       "You can request access to, correction, or deletion of your personal data. For any privacy-related requests, contact us via our support channels.",
//   },
// ];

// const Privacy = () => {
//   const [activeIndex, setActiveIndex] = useState(null);

//   const toggleIndex = (index) => {
//     setActiveIndex(activeIndex === index ? null : index);
//   };

//   return (
//     <div
//       className="privacy-page"
//       style={{
//         maxWidth: "850px",
//         margin: "50px auto",
//         padding: "20px",
//         fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//         color: "#333",
//       }}
//     >
//       <h1 style={{ textAlign: "center", fontSize: "2.8rem", marginBottom: "10px" }}>
//         Privacy Policy
//       </h1>
//       <p style={{ textAlign: "center", marginBottom: "30px", color: "#555", fontSize: "1.1rem" }}>
//         Your privacy is important to us. Please read the following information.
//       </p>

//       <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
//         {privacyData.map((item, index) => (
//           <div
//             key={index}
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

// export default Privacy;














import React, { useState } from "react";
import { FaChevronDown, FaLock } from "react-icons/fa";
import BackButton from "./BackButton";

const privacyData = [
  {
    title: "Personal Information",
    content:
      "We collect personal information such as name, email, and phone number when you make a booking or contact us. This information is used solely to provide and improve our services.",
  },
  {
    title: "Data Usage",
    content:
      "Your data is used to process bookings, send notifications, provide customer support, and improve user experience. We do not sell your personal information to third parties.",
  },
  {
    title: "Cookies & Tracking",
    content:
      "Our website may use cookies and similar technologies to enhance your experience, analyze traffic, and remember preferences. You can manage cookies via your browser settings.",
  },
  {
    title: "Third-Party Services",
    content:
      "We may share limited information with trusted service providers who assist in booking, payment processing, or customer support. All third-party providers are required to protect your data.",
  },
  {
    title: "Security Measures",
    content:
      "We implement strict security measures including SSL encryption, secure payment gateways, and regular system audits to protect your information from unauthorized access.",
  },
  {
    title: "Your Rights",
    content:
      "You can request access to, correction, or deletion of your personal data. For any privacy-related requests, contact us via our support channels.",
  },
];

const Privacy = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [search, setSearch] = useState("");

  const toggleIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const filteredPrivacy = privacyData.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const highlightText = (text) => {
    if (!search) return text;
    const regex = new RegExp(`(${search})`, "gi");
    return text.split(regex).map((part, i) =>
      regex.test(part) ? (
        <mark
          key={i}
          style={{
            background: "linear-gradient(90deg,#facc15,#2563eb)",
            color: "#000",
          }}
        >
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
   
    <div
      className="privacy-page"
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
        Privacy Policy
      </h1>
  
      <p
        style={{
          textAlign: "center",
          marginBottom: "40px",
          fontSize: "1.1rem",
          color: "#555",
        }}
      >
        Your privacy is important to us. Please read the following information.
      </p>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search privacy topics..."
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
        onFocus={(e) =>
          (e.currentTarget.style.boxShadow = "0 0 15px rgba(38, 99, 235, 0.6)")
        }
        onBlur={(e) =>
          (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)")
        }
      />

      {/* Privacy Terms */}
      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        {filteredPrivacy.map((item, index) => (
          <div
            key={index}
            className={`privacy-card ${activeIndex === index ? "active" : ""}`}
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
                <FaLock
                  style={{
                    color: "#2563eb",
                    fontSize: "1.3rem",
                    transition: "all 0.4s ease",
                    transform:
                      activeIndex === index
                        ? "translateY(-2px) scale(1.2)"
                        : "translateY(0) scale(1)",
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

export default Privacy;
