import { createContext, useState } from "react";

export const TokenContext = createContext(null);

export function TokenProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [fullName, setFullName] = useState(localStorage.getItem("fullName"));

  return (
    <TokenContext.Provider value={{ token, setToken, fullName, setFullName }}>
      {children}
    </TokenContext.Provider>
  );
}