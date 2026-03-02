// const TravelBlog = () => {
//   const blogs = [
//     {
//       title: "10 Hidden Gems to Visit in Europe",
//       image:
//         "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
//       tag: "Europe",
//       desc:
//         "Discover breathtaking destinations in Europe that most tourists miss. From secret villages to untouched coastlines.",
//       author: "Sky Booker Editorial",
//       time: "5 min read",
//     },
//     {
//       title: "Best Time to Book Flights for Cheaper Prices",
//       image:
//         "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca",
//       tag: "Flights",
//       desc:
//         "Learn airline pricing hacks and insider tips to book flights at the lowest fares.",
//       author: "Aviation Expert",
//       time: "4 min read",
//     },
//     {
//       title: "Dubai Travel Guide: What to See & Do",
//       image:
//         "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
//       tag: "Middle East",
//       desc:
//         "A complete guide to Dubai including attractions, shopping, culture, and travel tips.",
//       author: "Travel Blogger",
//       time: "6 min read",
//     },
//     {
//       title: "Solo Travel: How to Travel Safely Alone",
//       image:
//         "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
//       tag: "Tips",
//       desc:
//         "Essential safety tips and confidence hacks for solo travelers around the world.",
//       author: "Global Nomad",
//       time: "3 min read",
//     },
//   ];

//   return (
//     <section className="travel-blog">
//       <div className="blog-header">
//         <h2>Travel Inspiration & Stories</h2>
//         <p>Expert tips, destination guides & travel hacks</p>
//       </div>

//       {/* Featured Blog */}
//       <div className="featured-blog">
//         <img
//           src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
//           alt="Featured travel"
//         />
//         <div className="featured-content">
//           <span className="tag">Featured</span>
//           <h3>Ultimate Travel Bucket List for 2026</h3>
//           <p>
//             Explore must-visit destinations around the world and start planning
//             your dream trips today.
//           </p>
//           <button>Read Article</button>
//         </div>
//       </div>

//       {/* Blog Cards */}
//       <div className="blog-grid">
//         {blogs.map((b, i) => (
//           <div className="blog-card" key={i}>
//             <img src={b.image} alt={b.title} />
//             <div className="blog-content">
//               <span className="tag">{b.tag}</span>
//               <h4>{b.title}</h4>
//               <p>{b.desc}</p>
//               <div className="blog-meta">
//                 <span>{b.author}</span>
//                 <span>• {b.time}</span>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <style>{`
//         .travel-blog {
//           padding: 90px 6%;
//           background: #f9fbff;
//         }

//         .blog-header {
//           text-align: center;
//           margin-bottom: 60px;
//         }

//         .blog-header h2 {
//           font-size: 42px;
//           font-weight: 900;
//           color: #0b1c3f;
//         }

//         .blog-header p {
//           color: #5f6f8a;
//           margin-top: 10px;
//         }

//         /* Featured Blog */
//         .featured-blog {
//           display: grid;
//           grid-template-columns: 1.3fr 1fr;
//           gap: 40px;
//           background: white;
//           border-radius: 24px;
//           overflow: hidden;
//           box-shadow: 0 25px 70px rgba(0,0,0,.08);
//           margin-bottom: 70px;
//         }

//         .featured-blog img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//         }

//         .featured-content {
//           padding: 50px;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//         }

//         .tag {
//           background: #0b5ed7;
//           color: white;
//           padding: 6px 14px;
//           border-radius: 20px;
//           font-size: 12px;
//           font-weight: 600;
//           width: fit-content;
//           margin-bottom: 15px;
//         }

//         .featured-content h3 {
//           font-size: 30px;
//           font-weight: 900;
//           color: #0b1c3f;
//           margin-bottom: 15px;
//         }

//         .featured-content p {
//           color: #5f6f8a;
//           font-size: 16px;
//           line-height: 1.7;
//           margin-bottom: 25px;
//         }

//         .featured-content button {
//           background: #0b5ed7;
//           color: white;
//           border: none;
//           padding: 14px 28px;
//           border-radius: 30px;
//           font-size: 15px;
//           cursor: pointer;
//           width: fit-content;
//         }

//         .featured-content button:hover {
//           background: #084298;
//         }

//         /* Blog Grid */
//         .blog-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
//           gap: 30px;
//         }

//         .blog-card {
//           background: white;
//           border-radius: 20px;
//           overflow: hidden;
//           box-shadow: 0 15px 40px rgba(0,0,0,.07);
//           transition: transform .4s ease;
//         }

//         .blog-card:hover {
//           transform: translateY(-8px);
//         }

//         .blog-card img {
//           width: 100%;
//           height: 190px;
//           object-fit: cover;
//         }

//         .blog-content {
//           padding: 25px;
//         }

//         .blog-content h4 {
//           font-size: 18px;
//           font-weight: 800;
//           margin: 12px 0;
//           color: #0b1c3f;
//         }

//         .blog-content p {
//           font-size: 14px;
//           color: #5f6f8a;
//           line-height: 1.6;
//         }

//         .blog-meta {
//           margin-top: 15px;
//           font-size: 13px;
//           color: #8896ad;
//         }

//         @media(max-width:900px){
//           .featured-blog {
//             grid-template-columns: 1fr;
//           }
//         }

//         @media(max-width:600px){
//           .blog-header h2 {
//             font-size: 32px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default TravelBlog;












import React from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "./BackButton";

const TravelBlog = () => {
  const navigate = useNavigate();

  const blogs = [
    {
      title: "10 Hidden Gems to Visit in Europe",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
      tag: "Europe",
      desc: "Discover breathtaking destinations in Europe that most tourists miss. From secret villages to untouched coastlines.",
      author: "Sky Booker Editorial",
      time: "5 min read",
      content: "Full detailed article about hidden gems in Europe..." // add full content
    },
    {
      title: "Best Time to Book Flights for Cheaper Prices",
      image: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca",
      tag: "Flights",
      desc: "Learn airline pricing hacks and insider tips to book flights at the lowest fares.",
      author: "Aviation Expert",
      time: "4 min read",
      content: "Full detailed article about best time to book flights..." 
    },
    {
      title: "Dubai Travel Guide: What to See & Do",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
      tag: "Middle East",
      desc: "A complete guide to Dubai including attractions, shopping, culture, and travel tips.",
      author: "Travel Blogger",
      time: "6 min read",
      content: "Full detailed Dubai travel guide content..."
    },
    {
      title: "Solo Travel: How to Travel Safely Alone",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      tag: "Tips",
      desc: "Essential safety tips and confidence hacks for solo travelers around the world.",
      author: "Global Nomad",
      time: "3 min read",
      content: "Full detailed tips for solo travelers..." 
    },
  ];

  return (
    <section className="travel-blog">
 
      <div className="blog-header">
        <h2>Travel Inspiration & Stories</h2>
        <p>Expert tips, destination guides & travel hacks</p>
      </div>

      {/* Featured Blog */}
      <div className="featured-blog">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="Featured travel"
        />
        <div className="featured-content">
          <span className="tag">Featured</span>
          <h3>Ultimate Travel Bucket List for 2026</h3>
          <p>
            Explore must-visit destinations around the world and start planning
            your dream trips today.
          </p>
          <button onClick={() => navigate("/blogdetails", { state: blogs[0] })}>
            Read Article
          </button>
        </div>
      </div>

      {/* Blog Cards */}
      <div className="blog-grid">
        {blogs.map((b, i) => (
          <div
            className="blog-card"
            key={i}
            onClick={() => navigate("/blogdetails", { state: b })}
            style={{ cursor: "pointer" }}
          >
            <img src={b.image} alt={b.title} />
            <div className="blog-content">
              <span className="tag">{b.tag}</span>
              <h4>{b.title}</h4>
              <p>{b.desc}</p>
              <div className="blog-meta">
                <span>{b.author}</span>
                <span>• {b.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .travel-blog {
          padding: 90px 6%;
          background: #f9fbff;
        }

        .blog-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .blog-header h2 {
          font-size: 42px;
          font-weight: 900;
          color: #0b1c3f;
        }

        .blog-header p {
          color: #5f6f8a;
          margin-top: 10px;
        }

        /* Featured Blog */
        .featured-blog {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 40px;
          background: white;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 25px 70px rgba(0,0,0,.08);
          margin-bottom: 70px;
        }

        .featured-blog img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .featured-content {
          padding: 50px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .tag {
          background: #0b5ed7;
          color: white;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          width: fit-content;
          margin-bottom: 15px;
        }

        .featured-content h3 {
          font-size: 30px;
          font-weight: 900;
          color: #0b1c3f;
          margin-bottom: 15px;
        }

        .featured-content p {
          color: #5f6f8a;
          font-size: 16px;
          line-height: 1.7;
          margin-bottom: 25px;
        }

        .featured-content button {
          background: #0b5ed7;
          color: white;
          border: none;
          padding: 14px 28px;
          border-radius: 30px;
          font-size: 15px;
          cursor: pointer;
          width: fit-content;
        }

        .featured-content button:hover {
          background: #084298;
        }

        /* Blog Grid */
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 30px;
        }

        .blog-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 15px 40px rgba(0,0,0,.07);
          transition: transform .4s ease;
        }

        .blog-card:hover {
          transform: translateY(-8px);
        }

        .blog-card img {
          width: 100%;
          height: 190px;
          object-fit: cover;
        }

        .blog-content {
          padding: 25px;
        }

        .blog-content h4 {
          font-size: 18px;
          font-weight: 800;
          margin: 12px 0;
          color: #0b1c3f;
        }

        .blog-content p {
          font-size: 14px;
          color: #5f6f8a;
          line-height: 1.6;
        }

        .blog-meta {
          margin-top: 15px;
          font-size: 13px;
          color: #8896ad;
        }

        @media(max-width:900px){
          .featured-blog {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width:600px){
          .blog-header h2 {
            font-size: 32px;
          }
        }
      `}</style>
    </section>
  );
};

export default TravelBlog;
