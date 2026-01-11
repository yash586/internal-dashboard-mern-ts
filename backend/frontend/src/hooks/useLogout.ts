import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const useLogout = () => {
  const { setToken } = useAuth();
  const navigate = useNavigate();

  return () => {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/login");
  };
};
