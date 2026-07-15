import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import Loader from "./Loader";

function ProtectRoute({ children, isAuthenticated, redirect, requiredRole=[] }) {
  console.log(requiredRole)
  const { isLogin, isLoading, user } = useSelector((state) => state.user);
  if (isLoading) {
    return <Loader />;
  }
  if (isLogin !== isAuthenticated) {
    return <Navigate to={redirect} />;
  }
  if (requiredRole.length>0 && !requiredRole.includes(user.role)) {
    return <Navigate to={redirect} />;
  }

  return children ? children : <Outlet />;
}

export default ProtectRoute;
