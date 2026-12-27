import React from "react";

class Counter extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            count: 0
        };
    }

    increment = () => {
        this.setState(prevState => ({
            count: prevState.count + 1
        }));
    };

    render() {
        return this.props.render(
            this.state.count,
            this.increment
        );
    }
}

export default Counter;