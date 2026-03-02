import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { PremiumProvider } from "./PremiumContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
   <PremiumProvider> {/* <-- wrap your app */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PremiumProvider>
  </React.StrictMode>
);
