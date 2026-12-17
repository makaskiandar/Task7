import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext/AuthContext";

export default function ProtectedRoute({ allow, children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090a12] flex items-center justify-center text-sm text-white/50">
        Loading...
      </div>
    );
  }

  if (!user || !allow.includes(user.role)) return <Navigate to="/" replace />;

  return children;
}