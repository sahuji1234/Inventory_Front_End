import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, role }) {

    const { user } = useAuth();

    if (!user) {

        return <Navigate to="/" replace />;

    }

    if (user.role !== role) {

        if (user.role === "ROLE_CREATOR") {

            return <Navigate to="/creator/dashboard" replace />;

        }

        return <Navigate to="/purchaser/dashboard" replace />;

    }

    return children;

}

export default ProtectedRoute;