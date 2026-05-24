import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  getProfile,
  isAdminSession,
  clearAdminSession,
  saveAdminSession,
} from "../api/auth";

const ProtectedRoute = ({ children }) => {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const verify = async () => {
      if (!isAdminSession()) {
        setStatus("denied");
        return;
      }

      try {
        const profile = await getProfile();
        if (profile?.role !== "admin") {
          clearAdminSession();
          setStatus("denied");
          return;
        }
        saveAdminSession(profile);
        setStatus("ok");
      } catch {
        clearAdminSession();
        setStatus("denied");
      }
    };

    verify();
  }, []);

  if (status === "loading") {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-dark" role="status" />
      </div>
    );
  }

  if (status === "denied") {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
