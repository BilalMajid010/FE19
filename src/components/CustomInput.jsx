import React from "react";

class CustomInput extends React.Component {
    constructor(props) {
        super(props);

        this.inputRef = React.createRef();
    }

    focusInput = () => {
        this.inputRef.current.focus();
    };

    render() {
        return (
            <div className="input-section">
                <input
                    ref={this.inputRef}
                    type="text"
                    placeholder="Enter employee name"
                />

                <button onClick={this.focusInput}>
                    Focus Input
                </button>
            </div>
        );
    }
}

export default CustomInput;