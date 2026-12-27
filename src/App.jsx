import React from "react";
import EmployeeDashboard from "./components/EmployeeDashboard";
import ErrorBoundary from "./components/ErrorBoundary";
import CustomInput from "./components/CustomInput";
import Counter from "./components/Counter";
import withLogger from "./hoc/withLogger";

const LoggedDashboard = withLogger(EmployeeDashboard);

class App extends React.Component {
    render() {
        return (
            <div className="container">
                <h1>FE19 - Legacy React Application</h1>

                <section>
                    <h2>1. Employee Dashboard</h2>

                    <ErrorBoundary>
                        <LoggedDashboard username="Bilal" />
                    </ErrorBoundary>
                </section>

                <section>
                    <h2>2. Class Component Refs</h2>
                    <CustomInput />
                </section>

                <section>
                    <h2>3. Render Props</h2>

                    <Counter
                        render={(count, increment) => (
                            <div>
                                <h3>Count: {count}</h3>
                                <button onClick={increment}>
                                    Increase Counter
                                </button>
                            </div>
                        )}
                    />
                </section>

                <section>
                    <h2>4. Component Composition</h2>

                    <div className="card">
                        <h3>Employee Information</h3>
                        <p>Name: Bilal</p>
                        <p>Position: Software Engineer</p>
                        <p>Department: Software</p>
                    </div>
                </section>
            </div>
        );
    }
}

export default App;