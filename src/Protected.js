import { Navigate } from "react-router-dom";
import Dashboard from "./Dashboard";
import useAuth from "./useAuth";

export default function Protected() {
    const { isLoggedIn } = useAuth();

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    return <Dashboard />;
}
