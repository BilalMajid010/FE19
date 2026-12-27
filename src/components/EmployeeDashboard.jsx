import React from "react";
import Card from "./Card";

class EmployeeDashboard extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            employees: [
                { id: 1, name: "Bilal", department: "Software", salary: 85000 },
                { id: 2, name: "Ahmed", department: "HR", salary: 60000 },
                { id: 3, name: "Ali", department: "Marketing", salary: 70000 },
                { id: 4, name: "Usman", department: "Software", salary: 90000 }
            ],
            hasError: false
        };
    }

    triggerError = () => {
        this.setState({
            hasError: true
        });
    };

    render() {
        if (this.state.hasError) {
            throw new Error("Test error from Employee Dashboard");
        }

        return (
            <div>
                <h2>Employee Dashboard</h2>

                <p>Welcome, {this.props.username}</p>

                <div className="employee-list">
                    {this.state.employees.map(employee => (
                        <Card key={employee.id}>
                            <h3>{employee.name}</h3>
                            <p>Department: {employee.department}</p>
                            <p>Salary: PKR {employee.salary.toLocaleString()}</p>
                        </Card>
                    ))}
                </div>

                <button className="error-button" onClick={this.triggerError}>
                    Test Error Boundary
                </button>
            </div>
        );
    }
}

export default EmployeeDashboard;