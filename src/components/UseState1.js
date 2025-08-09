import React, { useState } from "react";


// const APP = () => {
//     const array = useState(0);
//     const counter = array[0];
//     const setCounter = array[1];

//     function increaseCounter() {
//         setCounter(counter + 1);
//     }
//     console.log(array);
//     return (
//         <div>
//             <h1>Counter:{counter}</h1>
//             <button onClick={increaseCounter} >Increase</button>
//         </div>
//     );
// };


// destructuring

const APP = () => {
    const [counter, setCounter] = useState(0);
    const [name, setName] = useState("");

    function increaseCounter() {
        setCounter(counter + 1);
    }
    return (
        <div>
            <input type='text' onChange={(e) => setName(e.target.value)} />
            <h1>
                {name}has clicked {counter} times!!

            </h1>
            <button onClick={increaseCounter} >Increase</button>
        </div>
    );
};

export default APP;