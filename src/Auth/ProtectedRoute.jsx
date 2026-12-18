import { Navigate, Outlet } from "react-router-dom";
import { Auth_login } from "../Context/LoginContent";
function ProtectedRoutes() {
  const { state } = Auth_login();
   if (state.isLoading)return;
  if (!state.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}


export default ProtectedRoutes