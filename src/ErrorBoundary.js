import React from "react";

export default class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: "24px", textAlign: "center" }}>
                    <h1>Something went wrong.</h1>
                    <p>{this.state.error?.message || "An unexpected error occurred."}</p>
                    <button
                        type="button"
                        onClick={() => this.setState({ hasError: false, error: null })}
                        style={{ marginTop: "16px", padding: "8px 16px" }}
                    >
                        Try again
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}
