import { createContext, useState } from "react";

export const allDataContext = createContext();

export function DataProvider({ children }) {
  const [userData, setUserData] = useState("");

  return (
    <allDataContext.Provider
      value={{
        userData: userData,
        setUserData: setUserData,
      }}
    >
      {children}
    </allDataContext.Provider>
  );
}
