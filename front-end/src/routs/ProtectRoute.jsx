import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { TokenContext } from "../context/auth";

export default function ProtectRoute({ children }) {
  const { token } = useContext(TokenContext);

  return token ? children : <Navigate to="/login" />;
}