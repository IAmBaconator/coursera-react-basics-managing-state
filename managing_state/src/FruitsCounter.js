import React from "react";

function FruitsCounter(props) {
    return (
        <div>
            <h2>Total Fruits: {props.length}</h2>
        </div>
    );
};

export default FruitsCounter;