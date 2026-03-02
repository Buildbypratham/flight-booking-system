import React, { createContext, useState } from "react";

// Create Context
export const PremiumContext = createContext();

// Provider component
export const PremiumProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null = not logged in, else {name, email, etc.}
  const [premiumUser, setPremiumUser] = useState(false); // true if premium

  // Mock login function
  const login = (username) => {
    setUser({ name: username });
    setPremiumUser(false); // default to normal user
  };

  // Mock logout function
  const logout = () => {
    setUser(null);
    setPremiumUser(false);
  };

  // Upgrade to premium
  const upgradeToPremium = () => {
    if (user) setPremiumUser(true);
    else alert("Please login first!");
  };

  return (
    <PremiumContext.Provider
      value={{ user, premiumUser, login, logout, upgradeToPremium }}
    >
      {children}
    </PremiumContext.Provider>
  );
};
