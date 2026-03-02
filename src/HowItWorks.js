import React from "react";

const HowItWorks = () => {
  const steps = [
    {
      step: "01",
      title: "Search Flights",
      desc: "Enter your route, travel dates and passengers to instantly find the best flight options.",
      icon: "🔍",
    },
    {
      step: "02",
      title: "Compare & Select",
      desc: "Compare prices, timings, airlines and choose the flight that suits you best.",
      icon: "✈️",
    },
    {
      step: "03",
      title: "Book Securely",
      desc: "Complete your booking with secure payment options and zero hidden charges.",
      icon: "💳",
    },
    {
      step: "04",
      title: "Fly & Enjoy",
      desc: "Get instant confirmation, manage your booking and enjoy a smooth journey.",
      icon: "🌍",
    },
  ];

  return (
    <section className="how-it-works">
      <style>{`
        .how-it-works {
          padding: 7px 6%;
          background: #ffffff;
        }

        .hiw-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .hiw-header h2 {
          font-size: 32px;
          font-weight: 800;
          color: #202124;
          margin-bottom: 8px;
        }

        .hiw-header p {
          font-size: 14px;
          color: #5f6368;
        }

        .hiw-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 25px;
        }

        .hiw-card {
          background: #f4f7fe;
          border-radius: 18px;
          padding: 30px 20px;
          text-align: center;
          position: relative;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .hiw-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.08);
        }

        .hiw-step {
          position: absolute;
          top: 15px;
          left: 15px;
          font-size: 14px;
          font-weight: 700;
          color: #1a73e8;
          background: #e8f0fe;
          padding: 4px 10px;
          border-radius: 20px;
        }

        .hiw-icon {
          width: 70px;
          height: 70px;
          margin: 0 auto 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #1a73e8, #4285f4);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          color: #fff;
          box-shadow: 0 10px 25px rgba(26,115,232,0.3);
        }

        .hiw-card h3 {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #202124;
        }

        .hiw-card p {
          font-size: 13px;
          line-height: 1.6;
          color: #5f6368;
        }

        @media (max-width: 1024px) {
          .hiw-steps {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .hiw-steps {
            grid-template-columns: 1fr;
          }

          .hiw-header h2 {
            font-size: 26px;
          }
        }
      `}</style>

      <div className="hiw-header">
        <h2>How It Works</h2>
        <p>Book your flight in just a few simple steps</p>
      </div>

      <div className="hiw-steps">
        {steps.map((item, index) => (
          <div className="hiw-card" key={index}>
            <span className="hiw-step">{item.step}</span>
            <div className="hiw-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
