import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const PlaneTransition = () => {
  const location = useLocation();
  const firstLoad = useRef(true);
  const prevPath = useRef(location.pathname);
  const [showPlane, setShowPlane] = useState(false);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    // ❌ Disable animation on first page load
    if (firstLoad.current) {
      firstLoad.current = false;
      prevPath.current = location.pathname;
      return;
    }

    // ➡️ Determine direction
    const dir = location.pathname > prevPath.current ? 1 : -1;
    setDirection(dir);
    prevPath.current = location.pathname;

    // ✈️ Trigger plane
    setShowPlane(true);

    const timer = setTimeout(() => {
      setShowPlane(false);
    }, 900); // plane duration

    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (!showPlane) return null;

  return (
    <motion.div
      initial={{
        x: direction > 0 ? "-120%" : "120%",
        y: 40,
        rotate: direction > 0 ? -10 : 10,
        opacity: 0,
      }}
      animate={{
        x: "0%",
        y: -10,
        rotate: 0,
        opacity: 1,
      }}
      exit={{
        x: direction > 0 ? "120%" : "-120%",
        y: -40,
        rotate: direction > 0 ? 10 : -10,
        opacity: 0,
      }}
      transition={{
        duration: 0.9,
        ease: "easeInOut",
      }}
      style={{
        position: "fixed",
        top: "45%",
        left: "50%",
        transform: "translateX(-50%)",
        fontSize: "46px",
        zIndex: 9999,
        pointerEvents: "none",
        filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.25))",
      }}
    >
      ✈️
    </motion.div>
  );
};

export default PlaneTransition;
