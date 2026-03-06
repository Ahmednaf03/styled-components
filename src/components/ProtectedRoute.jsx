import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = () => {

  const { user, loading } = useContext(AuthContext);

  /* this ensures that protected route waits
   until local storage is checked for reload auth*/ 
    if (loading) {
        return null;
    }

  return user ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;