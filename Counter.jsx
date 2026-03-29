import { useState } from "react";


function Counter(){
    const [Counter,setCounter]=useState(0)

    function IncreaseCounter(){
        setCounter(Counter+1)
    }


    function DecreaseCounter(){
        setCounter(Counter-1)
    }

    function ResetCounter(){
        setCounter(0)

    }


    return(

        <div>


             <h1>Count:{Counter}</h1>
             <button onClick={IncreaseCounter}>Increment</button>
             <button onClick={DecreaseCounter}>Decrease</button>
             <button onClick={ResetCounter}>Reset</button>
        </div>





    );





}
export default Counter;