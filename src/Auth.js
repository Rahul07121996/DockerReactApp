import { Navigate } from "react-router-dom";

const isLoggedIn = true; // Change to true or false

export default function Auth(Component) {
    return function ProtectedComponent(props) {
        if (!isLoggedIn) {
            return <Navigate to="/login" replace />;
        }

        return <Component {...props} />;
    };
}