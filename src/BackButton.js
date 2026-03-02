import { useNavigate } from "react-router-dom";

const BackButton = ({ label = "Back", style = {} }) => {
  const navigate = useNavigate();

  return (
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
        transition: "all 0.25s ease",
        ...style
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 10px 26px rgba(11,94,215,0.45)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 6px 16px rgba(11,94,215,0.35)";
      }}
    >
      <span
        style={{
          display: "inline-block",
          transition: "transform 0.25s ease"
        }}
      >
        ←
      </span>
      {label}
    </button>
  );
};

export default BackButton;
