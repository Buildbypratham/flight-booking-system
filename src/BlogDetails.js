import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const allBlogs = [
  {
    title: "Ultimate Travel Bucket List for 2026",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    tag: "Featured",
    desc: "Explore must-visit destinations around the world and start planning your dream trips today.",
    author: "Sky Booker Editorial",
    time: "5 min read",
    content: "Planning your dream trips starts with knowing the best destinations, hidden gems, and tips for 2026. Discover incredible cities, scenic spots, and insider advice to make your travel unforgettable."
  },
  {
    title: "10 Hidden Gems to Visit in Europe",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    tag: "Europe",
    desc: "Discover breathtaking destinations in Europe that most tourists miss. From secret villages to untouched coastlines.",
    author: "Sky Booker Editorial",
    time: "5 min read",
    content: "Europe has countless hidden gems that remain undiscovered by most travelers. Explore quaint villages, historic towns, and scenic landscapes away from the crowds."
  },
  {
    title: "Best Time to Book Flights for Cheaper Prices",
    image: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca",
    tag: "Flights",
    desc: "Learn airline pricing hacks and insider tips to book flights at the lowest fares.",
    author: "Aviation Expert",
    time: "4 min read",
    content: "Booking flights at the right time can save you hundreds. Learn pricing trends, best months, and tips to get the cheapest tickets without compromising comfort."
  },
  {
    title: "Dubai Travel Guide: What to See & Do",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
    tag: "Middle East",
    desc: "A complete guide to Dubai including attractions, shopping, culture, and travel tips.",
    author: "Travel Blogger",
    time: "6 min read",
    content: "Dubai is a city of modern marvels and cultural wonders. From Burj Khalifa to desert safaris, discover top attractions, shopping, dining, and travel hacks."
  },
  {
    title: "Solo Travel: How to Travel Safely Alone",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    tag: "Tips",
    desc: "Essential safety tips and confidence hacks for solo travelers around the world.",
    author: "Global Nomad",
    time: "3 min read",
    content: "Traveling solo can be liberating and fun if you plan correctly. Learn safety tips, packing hacks, and confidence-building strategies for a smooth solo journey."
  },
];

const BlogDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Initialize blog state from location.state or default to first blog
  const [blog, setBlog] = useState(location.state || allBlogs[0]);

  // Update state if location.state changes (when navigating from TravelBlog)
  useEffect(() => {
    if (location.state) setBlog(location.state);
  }, [location.state]);

  return (
    <section style={{ padding: "50px 6%", background: "#f9fbff", fontFamily: "Poppins, sans-serif" }}>
      {/* Back Button
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: 30,
          padding: "10px 20px",
          borderRadius: 12,
          border: "none",
          background: "#0b5ed7",
          color: "white",
          cursor: "pointer",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          transition: "all 0.3s ease"
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
        onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
      >
        ← Back
      </button> */}





      {/* Back Button */}
<button
  onClick={() => navigate(-1)}
  style={{
    marginBottom: 30,
    padding: "10px 18px",
    borderRadius: 14,
    border: "1px solid rgba(11,94,215,0.15)",
    background: "linear-gradient(135deg, #0b5ed7, #1e88e5)",
    color: "white",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    fontWeight: 500,
    boxShadow: "0 6px 16px rgba(11,94,215,0.35)",
    transition: "all 0.25s ease"
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.boxShadow = "0 10px 26px rgba(11,94,215,0.45)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.boxShadow = "0 6px 16px rgba(11,94,215,0.35)";
  }}
>
  <span
    style={{
      display: "inline-block",
      transition: "transform 0.25s ease"
    }}
    className="back-arrow"
  >
    ←
  </span>
  Back
</button>


      {/* Featured Blog */}
      <div style={{ position: "relative", borderRadius: 24, overflow: "hidden", marginBottom: 40 }}>
        <img
          src={blog.image}
          alt={blog.title}
          style={{
            width: "100%",
            borderRadius: 24,
            objectFit: "cover",
            maxHeight: 500,
            transition: "transform 0.8s ease"
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.45), transparent 70%)"
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            background: "#0b5ed7",
            color: "white",
            padding: "6px 16px",
            borderRadius: 20,
            fontSize: 14,
            fontWeight: 600,
            boxShadow: "0 4px 15px rgba(0,0,0,0.3)"
          }}
        >
          {blog.tag}
        </span>
      </div>

      {/* Blog Title & Author */}
      <h1 style={{ fontSize: 38, fontWeight: 900, color: "#0b1c3f", marginBottom: 10 }}>
        {blog.title}
      </h1>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 40 }}>
        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: "50%",
            background: "#0b5ed7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: 700,
            fontSize: 18,
            marginRight: 15,
            boxShadow: "0 5px 20px rgba(0,0,0,0.15)"
          }}
        >
          {blog.author.split(" ")[0][0]}
        </div>
        <div>
          <p style={{ margin: 0, fontWeight: 700, color: "#0b1c3f" }}>{blog.author}</p>
          <p style={{ margin: 0, fontSize: 14, color: "#8896ad" }}>{blog.time}</p>
        </div>
      </div>

      {/* Blog Content */}
      <p style={{ fontSize: 16, color: "#5f6f8a", lineHeight: 1.8, marginBottom: 50 }}>
        {blog.content}
      </p>

      {/* Related Blogs */}
      <h2 style={{ fontSize: 28, fontWeight: 900, color: "#0b1c3f", marginBottom: 20 }}>Related Articles</h2>
      <div style={{ display: "flex", overflowX: "auto", gap: 20, paddingBottom: 20 }}>
        {allBlogs
          .filter(b => b.title !== blog.title) // Exclude current blog
          .map((b, i) => (
            <div
              key={i}
              style={{
                minWidth: 280,
                borderRadius: 20,
                overflow: "hidden",
                background: "white",
                boxShadow: "0 15px 40px rgba(0,0,0,0.07)",
                cursor: "pointer",
                transition: "transform 0.3s, box-shadow 0.3s"
              }}
              onClick={() => setBlog(b)} // Update current blog dynamically
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 25px 60px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.07)";
              }}
            >
              <img src={b.image} alt={b.title} style={{ width: "100%", height: 160, objectFit: "cover" }} />
              <div style={{ padding: 15 }}>
                <span style={{ background: "#0b5ed7", color: "white", padding: "4px 10px", borderRadius: 14, fontSize: 12, fontWeight: 600 }}>{b.tag}</span>
                <h4 style={{ margin: "10px 0", fontSize: 18, fontWeight: 800, color: "#0b1c3f" }}>{b.title}</h4>
                <p style={{ fontSize: 14, color: "#5f6f8a", lineHeight: 1.4 }}>{b.desc}</p>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};

export default BlogDetails;
