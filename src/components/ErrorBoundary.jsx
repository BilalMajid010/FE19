import React from "react";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false
        };
    }

    static getDerivedStateFromError(error) {
        return {
            hasError: true
        };
    }

    componentDidCatch(error, info) {
        console.log("Error:", error);
        console.log("Error information:", info);
    }

    resetError = () => {
        this.setState({
            hasError: false
        });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="error-box">
                    <h2>Something went wrong!</h2>
                    <p>The employee section could not be displayed.</p>
                    <button onClick={this.resetError}>
                        Try Again
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;