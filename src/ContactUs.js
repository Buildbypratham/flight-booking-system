// import React from "react";
// import BackButton from "./BackButton";



// const ContactUs = () => {
  
    
//   return (
//     <div
//       className="contact-page"
//       style={{
//         maxWidth: "850px",
//         margin: "50px auto",
//         padding: "20px",
//         fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//         color: "#333",
//       }}
//     >
//       <BackButton />
      
//       <h1 style={{ textAlign: "center", fontSize: "2.8rem", marginBottom: "10px" }}>
//         Contact Us
//       </h1>
      
//       <p style={{ textAlign: "center", marginBottom: "30px", color: "#555", fontSize: "1.1rem" }}>
//         We are here to help you 24/7
//       </p>

//       <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
//         {/* Email Card */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             background: "#f5f5f5",
//             padding: "20px",
//             borderRadius: "12px",
//             boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
//           }}
//         >
//           <div style={{ marginRight: "15px", fontSize: "1.5rem" }}>📧</div>
//           <div>
//             <h3 style={{ margin: 0, fontSize: "1.2rem" }}>Email</h3>
//             <p style={{ margin: 0, fontSize: "1rem" }}>support@yourflightapp.com</p>
//           </div>
//         </div>

//         {/* Phone Card */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             background: "#f5f5f5",
//             padding: "20px",
//             borderRadius: "12px",
//             boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
//           }}
//         >
//           <div style={{ marginRight: "15px", fontSize: "1.5rem" }}>📞</div>
//           <div>
//             <h3 style={{ margin: 0, fontSize: "1.2rem" }}>Phone</h3>
//             <p style={{ margin: 0, fontSize: "1rem" }}>+91 98765 43210</p>
//           </div>
//         </div>
//       </div>

//       {/* Optional Contact Form */}
//       <div
//         style={{
//           marginTop: "40px",
//           padding: "25px",
//           background: "#fafafa",
//           borderRadius: "12px",
//           boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
//         }}
//       >
//         <h3 style={{ marginBottom: "15px", fontSize: "1.4rem" }}>Send Us a Message</h3>
//         <form style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
//           <input
//             type="text"
//             placeholder="Your Name"
//             style={{
//               padding: "12px 15px",
//               borderRadius: "8px",
//               border: "1px solid #ddd",
//               fontSize: "1rem",
//             }}
//           />
//           <input
//             type="email"
//             placeholder="Your Email"
//             style={{
//               padding: "12px 15px",
//               borderRadius: "8px",
//               border: "1px solid #ddd",
//               fontSize: "1rem",
//             }}
//           />
//           <textarea
//             placeholder="Your Message"
//             rows="5"
//             style={{
//               padding: "12px 15px",
//               borderRadius: "8px",
//               border: "1px solid #ddd",
//               fontSize: "1rem",
//               resize: "none",
//             }}
//           />
//           <button
//             type="submit"
//             style={{
//               padding: "12px 20px",
//               background: "#1a1a1a",
//               color: "#fff",
//               fontSize: "1rem",
//               fontWeight: "600",
//               borderRadius: "8px",
//               border: "none",
//               cursor: "pointer",
//               transition: "all 0.3s ease",
//             }}
//             onMouseOver={(e) => (e.target.style.background = "#333")}
//             onMouseOut={(e) => (e.target.style.background = "#1a1a1a")}
//           >
//             Send Message
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ContactUs;












import React, { useState } from "react";
import BackButton from "./BackButton";

const ContactUs = () => {
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [messageText, setMessageText] = useState("");

  // Status message
  const [status, setStatus] = useState("");

  const backendUrl = "http://localhost:8080/contact/send";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    if (!name || !email || !messageText) {
      setStatus("Please fill all fields.");
      return;
    }

    try {
      // 🔐 get JWT token same as Auth.js
      const token = localStorage.getItem("token");

      const response = await fetch(backendUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({
          name,
          email,
          message: messageText,
        }),
      });

      const data = await response.text();

      if (!response.ok) {
        throw new Error(data || "Failed to send message");
      }

      setStatus("Message sent successfully!");
      setName("");
      setEmail("");
      setMessageText("");
    } catch (err) {
      setStatus("Error: " + err.message);
    }
  };

  return (
    <div
      className="contact-page"
      style={{
        maxWidth: "850px",
        margin: "50px auto",
        padding: "20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#333",
      }}
    >
      <BackButton />

      <h1 style={{ textAlign: "center", fontSize: "2.8rem", marginBottom: "10px" }}>
        Contact Us
      </h1>

      <p style={{ textAlign: "center", marginBottom: "30px", color: "#555", fontSize: "1.1rem" }}>
        We are here to help you 24/7
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#f5f5f5",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ marginRight: "15px", fontSize: "1.5rem" }}>📧</div>
          <div>
            <h3 style={{ margin: 0, fontSize: "1.2rem" }}>Email</h3>
            <p style={{ margin: 0, fontSize: "1rem" }}>support@yourflightapp.com</p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#f5f5f5",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ marginRight: "15px", fontSize: "1.5rem" }}>📞</div>
          <div>
            <h3 style={{ margin: 0, fontSize: "1.2rem" }}>Phone</h3>
            <p style={{ margin: 0, fontSize: "1rem" }}>+91 98765 43210</p>
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: "40px",
          padding: "25px",
          background: "#fafafa",
          borderRadius: "12px",
          boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
        }}
      >
        <h3 style={{ marginBottom: "15px", fontSize: "1.4rem" }}>Send Us a Message</h3>
        <form
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              fontSize: "1rem",
            }}
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              fontSize: "1rem",
            }}
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              fontSize: "1rem",
              resize: "none",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px 20px",
              background: "#1a1a1a",
              color: "#fff",
              fontSize: "1rem",
              fontWeight: "600",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.background = "#333")}
            onMouseOut={(e) => (e.target.style.background = "#1a1a1a")}
          >
            Send Message
          </button>
        </form>

        {status && (
          <p
            style={{
              marginTop: "15px",
              color: status.startsWith("Error") ? "red" : "green",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            {status}
          </p>
        )}
      </div>
    </div>
  );
};

export default ContactUs;
