import { useState } from "react";

function UseState() {
    let [counter, setCounter] = useState(0);
    return (
        <>
            <h1>Counter : {counter}</h1>
            <button onClick={() => { setCounter(counter++); console.log(counter) }}>Plus</button>
            <button onClick={() => { setCounter(counter--); console.log(counter) }}>Minus</button>
        </>
    )
}

export default UseState;