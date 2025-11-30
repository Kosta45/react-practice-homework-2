import React, { createContext, useState } from "react";

export const ViewContext = createContext();

export const ViewProvider = ({ children }) => {
  const [viewType, setViewType] = useState("cards");
  const toggleView = () =>
    setViewType((prev) => (prev === "cards" ? "table" : "cards"));

  return (
    <ViewContext.Provider value={{ viewType, toggleView }}>
      {children}
    </ViewContext.Provider>
  );
};
