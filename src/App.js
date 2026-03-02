import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Results from './Results';
import SeatSelection from './SeatSelectionSVG';
import Checkout from './Checkout';
import Success from './Success';
import Auth from './Auth';
import AdminDashboard from './AdminDashboard';
import SeatSelectionSVG from './SeatSelectionSVG';
import PassengerDetails from './PassengerDetails';

import MultiCityFlight from "./MultiCityFlight";
import AdminRoute from "./AdminRoute";




// Quick Links
// import SearchFlights from "./SearchFlights";
import MyBookings from "./MyBookings";

import SpecialOffers from "./SpecialOffers";
import Destinations from "./Destinations";
import TravelBlog from "./TravelBlog";
import AboutUs from "./AboutUs";
import Sitemap from './SiteMap';

// Support
import FAQ from "./FAQ";
import ContactUs from "./ContactUs";
import Terms from "./Terms";
import Privacy from "./Privacy";
import HelpCenter from "./HelpCenter";

import FlightsSearch from './FlightsSearch';
import ManageBooking from './ManageBooking';
import FlightResults from './FlightResults';
import DestinationDetails from './DestinationDetails';
import BlogDetails from './BlogDetails';
import PriceAlerts from './PriceAlerts';
import PaymentPage from './PaymentPage';
import AnimatedRoutes from './AnimatedRoutes';
import BoardingPass from './BoardingPass';




function App() {
  return (
   
      <Routes>
       
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/results" element={<Results />} />
        <Route path="/seats" element={<SeatSelection />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/admin" element={<AdminDashboard />} />
       <Route path="/SeatSelection"  element= {<SeatSelectionSVG />}  />
      <Route path="/passengerdetails" element={<PassengerDetails />} />
    
      <Route path="flightresults"  element={ <FlightResults/>}  />
      <Route path="destinationdetails"  element={<DestinationDetails />} />
      <Route path="blogdetails"  element={<BlogDetails />}   />
      <Route path="multicityflight"  element={<MultiCityFlight />}  />
      <Route path="/mybookings"  element={<MyBookings />}  />
       <Route path="/pricealerts"  element={<PriceAlerts />}  />
       <Route path="/paymentpage" element={<PaymentPage />}  />
       {/* <Route path="/boardingpass" element={<BoardingPass />} />
        */}
        <Route path="boardingpass"  element={<BoardingPass  />}  />
        <Route
  path="/admin"
  element={
    <AdminRoute>
      <AdminDashboard />
    </AdminRoute>
  }
/>




      
        {/* Quick Links */}
        {/* <Route path="/search-flights" element={<SearchFlights />} /> */
        <Route path="/my-bookings" element={<MyBookings />} /> }

        <Route path="/offers" element={<SpecialOffers />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/blog" element={<TravelBlog />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/sitemap" element={<Sitemap />} />

        {/* Support */}
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/help" element={<HelpCenter />} />
      
   <Route path="/multi-city" element={<MultiCityFlight />} />
   <Route path="/flightssearch"  element={<FlightsSearch />} />
   <Route path="/managebooking" element={<ManageBooking />} />
        

      </Routes>
  
  );
}

export default App;








// import AnimatedRoutes from "./AnimatedRoutes";

// function App() {
//   return <AnimatedRoutes />;
// }

// export default App;



