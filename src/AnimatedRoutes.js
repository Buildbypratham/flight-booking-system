import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

// ✈️ Plane animation
import PlaneTransition from "./PlaneTransition";

// Pages
import Home from "./Home";
import Results from "./Results";
import SeatSelectionSVG from "./SeatSelectionSVG";
import Checkout from "./Checkout";
import Success from "./Success";
import Auth from "./Auth";
import AdminDashboard from "./AdminDashboard";
import PassengerDetails from "./PassengerDetails";
import MultiCityFlight from "./MultiCityFlight";
import MyBookings from "./MyBookings";
import SpecialOffers from "./SpecialOffers";
import Destinations from "./Destinations";
import TravelBlog from "./TravelBlog";
import AboutUs from "./AboutUs";
import Sitemap from "./SiteMap";
import FAQ from "./FAQ";
import ContactUs from "./ContactUs";
import Terms from "./Terms";
import Privacy from "./Privacy";
import HelpCenter from "./HelpCenter";
import FlightsSearch from "./FlightsSearch";
import ManageBooking from "./ManageBooking";
import FlightResults from "./FlightResults";
import DestinationDetails from "./DestinationDetails";
import BlogDetails from "./BlogDetails";
import PriceAlerts from "./PriceAlerts";
import PaymentPage from "./PaymentPage";

const pageAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      {/* ✈️ Plane animation on route change */}
      <PlaneTransition key={location.pathname} />

      <Routes location={location} key={location.pathname}>
        {[
          { path: "/", element: <Home /> },
          { path: "/login", element: <Auth /> },
          { path: "/results", element: <Results /> },
          { path: "/seats", element: <SeatSelectionSVG /> },
          { path: "/checkout", element: <Checkout /> },
          { path: "/success", element: <Success /> },
          { path: "/admin", element: <AdminDashboard /> },
          { path: "/passengerdetails", element: <PassengerDetails /> },
          { path: "/flightresults", element: <FlightResults /> },
          { path: "/destinationdetails", element: <DestinationDetails /> },
          { path: "/blogdetails", element: <BlogDetails /> },
          { path: "/multicityflight", element: <MultiCityFlight /> },
          { path: "/mybookings", element: <MyBookings /> },
          { path: "/pricealerts", element: <PriceAlerts /> },
          { path: "/paymentpage", element: <PaymentPage /> },
          { path: "/offers", element: <SpecialOffers /> },
          { path: "/destinations", element: <Destinations /> },
          { path: "/blog", element: <TravelBlog /> },
          { path: "/aboutus", element: <AboutUs /> },
          { path: "/sitemap", element: <Sitemap /> },
          { path: "/faq", element: <FAQ /> },
          { path: "/contact", element: <ContactUs /> },
          { path: "/terms", element: <Terms /> },
          { path: "/privacy", element: <Privacy /> },
          { path: "/help", element: <HelpCenter /> },
          { path: "/flightssearch", element: <FlightsSearch /> },
          { path: "/managebooking", element: <ManageBooking /> },
        ].map(({ path, element }) => (
          <Route
            key={path}
            path={path}
            element={
              <motion.div
                variants={pageAnimation}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeInOut" }}
                style={{ height: "100%" }}
              >
                {element}
              </motion.div>
            }
          />
        ))}
      </Routes>
    </AnimatePresence>
  );
};

export default AnimatedRoutes;
