// import React, { useState } from "react";

// const faqData = [
//   {
//     question: "How do I make a booking?",
//     answer:
//       "To make a booking, search your travel dates, choose your option, add details, and confirm payment.",
//   },
//   {
//     question: "Can I cancel or change my booking?",
//     answer:
//       "Yes, cancellation policies vary by provider. Go to ‘My Bookings’ and select the trip to modify.",
//   },
//   {
//     question: "What payment methods are accepted?",
//     answer:
//       "We accept credit/debit cards, UPI, net banking, and popular wallets.",
//   },
//   {
//     question: "Do I get a refund if I cancel?",
//     answer:
//       "Refund depends on the cancellation policy. Some bookings may be refundable with conditions.",
//   },
//   {
//     question: "Is customer support available?",
//     answer: "Yes! Support is available 24/7 via chat, email, or phone.",
//   },
// ];

// const FAQ = () => {
//   const [activeIndex, setActiveIndex] = useState(null);
//   const [search, setSearch] = useState("");

//   const toggleIndex = (index) => {
//     setActiveIndex(activeIndex === index ? null : index);
//   };

//   const filteredFAQ = faqData.filter((item) =>
//     item.question.toLowerCase().includes(search.toLowerCase())
//   );

//   const highlightText = (text) => {
//     if (!search) return text;
//     const regex = new RegExp(`(${search})`, "gi");
//     return text.split(regex).map((part, i) =>
//       regex.test(part) ? (
//         <mark key={i} style={{ background: "#ffe066", color: "#000" }}>
//           {part}
//         </mark>
//       ) : (
//         part
//       )
//     );
//   };

//   return (
//     <div
//       className="faq-page"
//       style={{
//         maxWidth: "850px",
//         margin: "50px auto",
//         padding: "20px",
//         fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//         color: "#333",
//       }}
//     >
//       <h1 style={{ textAlign: "center", fontSize: "2.8rem", marginBottom: "10px" }}>
//         Frequently Asked Questions
//       </h1>
//       <p style={{ textAlign: "center", marginBottom: "30px", color: "#555", fontSize: "1.1rem" }}>
//         Answers to common booking questions
//       </p>

//       <input
//         type="text"
//         placeholder="Search questions..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         style={{
//           width: "100%",
//           padding: "14px 20px",
//           marginBottom: "30px",
//           borderRadius: "12px",
//           border: "1px solid #ddd",
//           fontSize: "1rem",
//           boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
//           transition: "all 0.3s ease",
//         }}
//       />

//       <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
//         {filteredFAQ.map((item, index) => (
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
//                 fontSize: "1.15rem",
//                 background: "#f5f5f5",
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 transition: "all 0.4s ease",
//               }}
//             >
//               {highlightText(item.question)}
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
//               {item.answer}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default FAQ;














// import React, { useState } from "react";
// import { FaChevronDown } from "react-icons/fa"; // Animated arrow

// const faqData = [
//   {
//     question: "How do I make a booking?",
//     answer:
//       "To make a booking, search your travel dates, choose your option, add details, and confirm payment.",
//   },
//   {
//     question: "Can I cancel or change my booking?",
//     answer:
//       "Yes, cancellation policies vary by provider. Go to ‘My Bookings’ and select the trip to modify.",
//   },
//   {
//     question: "What payment methods are accepted?",
//     answer:
//       "We accept credit/debit cards, UPI, net banking, and popular wallets.",
//   },
//   {
//     question: "Do I get a refund if I cancel?",
//     answer:
//       "Refund depends on the cancellation policy. Some bookings may be refundable with conditions.",
//   },
//   {
//     question: "Is customer support available?",
//     answer: "Yes! Support is available 24/7 via chat, email, or phone.",
//   },
// ];

// const FAQ = () => {
//   const [activeIndex, setActiveIndex] = useState(null);
//   const [search, setSearch] = useState("");

//   const toggleIndex = (index) => {
//     setActiveIndex(activeIndex === index ? null : index);
//   };

//   const filteredFAQ = faqData.filter((item) =>
//     item.question.toLowerCase().includes(search.toLowerCase())
//   );

//   const highlightText = (text) => {
//     if (!search) return text;
//     const regex = new RegExp(`(${search})`, "gi");
//     return text.split(regex).map((part, i) =>
//       regex.test(part) ? (
//         <mark
//           key={i}
//           style={{
//             background: "linear-gradient(90deg, #ffe066, #ffba5c)",
//             color: "#000",
//             borderRadius: "4px",
//             padding: "0 4px",
//           }}
//         >
//           {part}
//         </mark>
//       ) : (
//         part
//       )
//     );
//   };

//   return (
//     <div
//       style={{
//         maxWidth: "950px",
//         margin: "60px auto",
//         padding: "0 20px",
//         fontFamily: "'Poppins', sans-serif",
//       }}
//     >
//       {/* Gradient Header */}
//       <h1
//         style={{
//           textAlign: "center",
//           fontSize: "3rem",
//           marginBottom: "10px",
//           fontWeight: 900,
//           background: "linear-gradient(90deg, #0b5ed7, #2563eb)",
//           WebkitBackgroundClip: "text",
//           WebkitTextFillColor: "transparent",
//           animation: "gradientMove 4s ease infinite",
//         }}
//       >
//         Frequently Asked Questions
//       </h1>
//       <p
//         style={{
//           textAlign: "center",
//           marginBottom: "40px",
//           color: "#5f6f8a",
//           fontSize: "1.15rem",
//         }}
//       >
//         Answers to common booking questions
//       </p>

//       {/* Glowing Search Input */}
//       <input
//         type="text"
//         placeholder="Search questions..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         style={{
//           width: "100%",
//           padding: "16px 20px",
//           marginBottom: "40px",
//           borderRadius: "16px",
//           border: "1px solid #ddd",
//           fontSize: "1rem",
//           boxShadow: "0 0 8px rgba(11, 94, 215, 0.3)",
//           transition: "all 0.3s ease",
//           outline: "none",
//           animation: "glowPulse 2.5s ease-in-out infinite",
//         }}
//       />

//       <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
//         {filteredFAQ.map((item, index) => (
//           <div
//             key={index}
//             style={{
//               borderRadius: "16px",
//               overflow: "hidden",
//               boxShadow:
//                 activeIndex === index
//                   ? "0 25px 60px rgba(0,0,0,0.15)"
//                   : "0 8px 25px rgba(0,0,0,0.05)",
//               transition: "all 0.4s ease",
//               cursor: "pointer",
//               background: "#fff",
//               transform: activeIndex === index ? "scale(1.02)" : "scale(1)",
//             }}
//           >
//             <div
//               onClick={() => toggleIndex(index)}
//               style={{
//                 padding: "20px 25px",
//                 fontWeight: 600,
//                 fontSize: "1.2rem",
//                 background: activeIndex === index ? "#f0f4ff" : "#f9f9f9",
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 transition: "all 0.4s ease",
//               }}
//             >
//               {highlightText(item.question)}
//               <FaChevronDown
//                 style={{
//                   fontSize: "1.4rem",
//                   transition: "all 0.4s ease",
//                   transform: activeIndex === index ? "rotate(180deg) translateY(-2px)" : "rotate(0deg)",
//                   color: "#0b5ed7",
//                   animation: activeIndex === index ? "bounce 0.6s" : "none",
//                 }}
//               />
//             </div>
//             <div
//               style={{
//                 maxHeight: activeIndex === index ? "500px" : "0",
//                 overflow: "hidden",
//                 padding: activeIndex === index ? "20px 25px" : "0 25px",
//                 fontSize: "1rem",
//                 lineHeight: "1.8",
//                 color: "#444",
//                 background: "#f9faff",
//                 transition: "all 0.4s ease",
//               }}
//             >
//               {item.answer}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Animations */}
//       <style>
//         {`
//           @keyframes glowPulse {
//             0% { box-shadow: 0 0 8px rgba(11, 94, 215, 0.3); }
//             50% { box-shadow: 0 0 18px rgba(11, 94, 215, 0.5); }
//             100% { box-shadow: 0 0 8px rgba(11, 94, 215, 0.3); }
//           }

//           @keyframes gradientMove {
//             0% { background-position: 0% 50%; }
//             50% { background-position: 100% 50%; }
//             100% { background-position: 0% 50%; }
//           }

//           @keyframes bounce {
//             0%, 100% { transform: translateY(0); }
//             50% { transform: translateY(-5px); }
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default FAQ;














import React, { useState } from "react";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa"; // Arrow + question icon
import BackButton from "./BackButton";

const faqData = [
  {
    question: "How do I make a booking?",
    answer:
      "To make a booking, search your travel dates, choose your option, add details, and confirm payment.",
  },
  {
    question: "Can I cancel or change my booking?",
    answer:
      "Yes, cancellation policies vary by provider. Go to ‘My Bookings’ and select the trip to modify.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "We accept credit/debit cards, UPI, net banking, and popular wallets.",
  },
  {
    question: "Do I get a refund if I cancel?",
    answer:
      "Refund depends on the cancellation policy. Some bookings may be refundable with conditions.",
  },
  {
    question: "Is customer support available?",
    answer: "Yes! Support is available 24/7 via chat, email, or phone.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [search, setSearch] = useState("");

  const toggleIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const filteredFAQ = faqData.filter((item) =>
    item.question.toLowerCase().includes(search.toLowerCase())
  );

  const highlightText = (text) => {
    if (!search) return text;
    const regex = new RegExp(`(${search})`, "gi");
    return text.split(regex).map((part, i) =>
      regex.test(part) ? (
        <mark
          key={i}
          style={{
            background: "linear-gradient(90deg, #ffe066, #ffba5c)",
            color: "#000",
            borderRadius: "4px",
            padding: "0 4px",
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
      style={{
        maxWidth: "950px",
        margin: "60px auto",
        padding: "0 20px",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <BackButton />
      {/* Gradient Header */}
      <h1
        style={{
          textAlign: "center",
          fontSize: "3rem",
          marginBottom: "10px",
          fontWeight: 900,
          background: "linear-gradient(90deg, #0b5ed7, #2563eb)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          animation: "gradientMove 4s ease infinite",
        }}
      >
        Frequently Asked Questions
      </h1>
      <p
        style={{
          textAlign: "center",
          marginBottom: "40px",
          color: "#5f6f8a",
          fontSize: "1.15rem",
        }}
      >
        Answers to common booking questions
      </p>

      {/* Glowing Search Input */}
      <input
        type="text"
        placeholder="Search questions..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "16px 20px",
          marginBottom: "40px",
          borderRadius: "16px",
          border: "1px solid #ddd",
          fontSize: "1rem",
          boxShadow: "0 0 8px rgba(11, 94, 215, 0.3)",
          transition: "all 0.3s ease",
          outline: "none",
          animation: "glowPulse 2.5s ease-in-out infinite",
        }}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {filteredFAQ.map((item, index) => (
          <div
            key={index}
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow:
                activeIndex === index
                  ? "0 25px 60px rgba(0,0,0,0.15)"
                  : "0 8px 25px rgba(0,0,0,0.05)",
              transition: "all 0.4s ease",
              cursor: "pointer",
              background: "#fff",
              transform: activeIndex === index ? "scale(1.02)" : "scale(1)",
            }}
          >
            {/* Header */}
            <div
              onClick={() => toggleIndex(index)}
              style={{
                padding: "20px 25px",
                fontWeight: 600,
                fontSize: "1.2rem",
                background: activeIndex === index ? "#f0f4ff" : "#f9f9f9",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                transition: "all 0.4s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <FaQuestionCircle
                  style={{
                    fontSize: "1.3rem",
                    color: "#2563eb",
                    transition: "all 0.3s ease",
                    transform: activeIndex === index ? "scale(1.2)" : "scale(1)",
                  }}
                />
                {highlightText(item.question)}
              </div>
              <FaChevronDown
                style={{
                  fontSize: "1.4rem",
                  transition: "all 0.4s ease",
                  transform: activeIndex === index
                    ? "rotate(180deg) translateY(-2px)"
                    : "rotate(0deg)",
                  color: "#0b5ed7",
                  animation: activeIndex === index ? "bounce 0.6s" : "none",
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
                lineHeight: "1.8",
                color: "#444",
                background: "#f9faff",
                transition: "all 0.4s ease",
              }}
            >
              {item.answer}
            </div>
          </div>
        ))}
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes glowPulse {
            0% { box-shadow: 0 0 8px rgba(11, 94, 215, 0.3); }
            50% { box-shadow: 0 0 18px rgba(11, 94, 215, 0.5); }
            100% { box-shadow: 0 0 8px rgba(11, 94, 215, 0.3); }
          }

          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }
        `}
      </style>
    </div>
  );
};

export default FAQ;
















// import React, { useState, useEffect } from "react";
// import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";
// import BackButton from "./BackButton";

// const FAQ = () => {
//   const [faqData, setFaqData] = useState([]);   // ← now from backend
//   const [activeIndex, setActiveIndex] = useState(null);
//   const [search, setSearch] = useState("");

//   // ✅ FETCH FAQ FROM BACKEND
//   useEffect(() => {
//     fetch("http://localhost:8080/api/faqs")
//       .then((res) => res.json())
//       .then((data) => setFaqData(data))
//       .catch((err) => console.error("FAQ fetch error:", err));
//   }, []);

//   const toggleIndex = (index) => {
//     setActiveIndex(activeIndex === index ? null : index);
//   };

//   const filteredFAQ = faqData.filter((item) =>
//     item.question.toLowerCase().includes(search.toLowerCase())
//   );

//   const highlightText = (text) => {
//     if (!search) return text;
//     const regex = new RegExp(`(${search})`, "gi");
//     return text.split(regex).map((part, i) =>
//       regex.test(part) ? (
//         <mark
//           key={i}
//           style={{
//             background: "linear-gradient(90deg, #ffe066, #ffba5c)",
//             color: "#000",
//             borderRadius: "4px",
//             padding: "0 4px",
//           }}
//         >
//           {part}
//         </mark>
//       ) : (
//         part
//       )
//     );
//   };

//   return (
//     <div
//       style={{
//         maxWidth: "950px",
//         margin: "60px auto",
//         padding: "0 20px",
//         fontFamily: "'Poppins', sans-serif",
//       }}
//     >
//       <BackButton />
//       {/* Gradient Header */}
//       <h1
//         style={{
//           textAlign: "center",
//           fontSize: "3rem",
//           marginBottom: "10px",
//           fontWeight: 900,
//           background: "linear-gradient(90deg, #0b5ed7, #2563eb)",
//           WebkitBackgroundClip: "text",
//           WebkitTextFillColor: "transparent",
//           animation: "gradientMove 4s ease infinite",
//         }}
//       >
//         Frequently Asked Questions
//       </h1>
//       <p
//         style={{
//           textAlign: "center",
//           marginBottom: "40px",
//           color: "#5f6f8a",
//           fontSize: "1.15rem",
//         }}
//       >
//         Answers to common booking questions
//       </p>

//       {/* Glowing Search Input */}
//       <input
//         type="text"
//         placeholder="Search questions..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         style={{
//           width: "100%",
//           padding: "16px 20px",
//           marginBottom: "40px",
//           borderRadius: "16px",
//           border: "1px solid #ddd",
//           fontSize: "1rem",
//           boxShadow: "0 0 8px rgba(11, 94, 215, 0.3)",
//           transition: "all 0.3s ease",
//           outline: "none",
//           animation: "glowPulse 2.5s ease-in-out infinite",
//         }}
//       />

//       <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
//         {filteredFAQ.map((item, index) => (
//           <div
//             key={index}
//             style={{
//               borderRadius: "16px",
//               overflow: "hidden",
//               boxShadow:
//                 activeIndex === index
//                   ? "0 25px 60px rgba(0,0,0,0.15)"
//                   : "0 8px 25px rgba(0,0,0,0.05)",
//               transition: "all 0.4s ease",
//               cursor: "pointer",
//               background: "#fff",
//               transform: activeIndex === index ? "scale(1.02)" : "scale(1)",
//             }}
//           >
//             {/* Header */}
//             <div
//               onClick={() => toggleIndex(index)}
//               style={{
//                 padding: "20px 25px",
//                 fontWeight: 600,
//                 fontSize: "1.2rem",
//                 background: activeIndex === index ? "#f0f4ff" : "#f9f9f9",
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 transition: "all 0.4s ease",
//               }}
//             >
//               <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//                 <FaQuestionCircle
//                   style={{
//                     fontSize: "1.3rem",
//                     color: "#2563eb",
//                     transition: "all 0.3s ease",
//                     transform: activeIndex === index ? "scale(1.2)" : "scale(1)",
//                   }}
//                 />
//                 {highlightText(item.question)}
//               </div>
//               <FaChevronDown
//                 style={{
//                   fontSize: "1.4rem",
//                   transition: "all 0.4s ease",
//                   transform: activeIndex === index
//                     ? "rotate(180deg) translateY(-2px)"
//                     : "rotate(0deg)",
//                   color: "#0b5ed7",
//                   animation: activeIndex === index ? "bounce 0.6s" : "none",
//                 }}
//               />
//             </div>
//             {/* Content */}
//             <div
//               style={{
//                 maxHeight: activeIndex === index ? "500px" : "0",
//                 overflow: "hidden",
//                 padding: activeIndex === index ? "20px 25px" : "0 25px",
//                 fontSize: "1rem",
//                 lineHeight: "1.8",
//                 color: "#444",
//                 background: "#f9faff",
//                 transition: "all 0.4s ease",
//               }}
//             >
//               {item.answer}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Animations */}
//       <style>
//         {`
//           @keyframes glowPulse {
//             0% { box-shadow: 0 0 8px rgba(11, 94, 215, 0.3); }
//             50% { box-shadow: 0 0 18px rgba(11, 94, 215, 0.5); }
//             100% { box-shadow: 0 0 8px rgba(11, 94, 215, 0.3); }
//           }

//           @keyframes gradientMove {
//             0% { background-position: 0% 50%; }
//             50% { background-position: 100% 50%; }
//             100% { background-position: 0% 50%; }
//           }

//           @keyframes bounce {
//             0%, 100% { transform: translateY(0); }
//             50% { transform: translateY(-5px); }
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default FAQ;
