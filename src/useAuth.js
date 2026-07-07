import { useState } from "react";

export default function useAuth() {
    const [isLoggedIn] = useState(true); // Change to false to test redirect behavior

    return { isLoggedIn };
}
