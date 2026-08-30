import { useState } from "react";


function LiftingState ()  {
    const [inputValue, setInputValue] = useState("");
    return(
        <>
        <InputComponents inputValue = {inputValue} setInputValue = {setInputValue} />
        <DisplayComponent inputValue ={inputValue} />
        </>
    )
}

export default LiftingState;

const InputComponents = ({inputValue, setInputValue}) =>{

    return(
        <div className="flex flex-col justify-center items-center h-screen">
        <input type="text"
         placeholder="enter the value" 
         value={inputValue}
         onChange={(e) => setInputValue(e.target.value)}/>
        </div>
    )
}

const DisplayComponent = ({inputValue}) => {
    return(
        <div className="flex flex-col justify-center items-center">
        <p>The Current Input Value is : {inputValue} </p>
        </div>
    )
}




