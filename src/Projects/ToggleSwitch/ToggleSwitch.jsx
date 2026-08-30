import { useState } from "react";

function ToggleSwitch () {
    const [change, useChange] = useState(false);

    const handleChange = () => {
        useChange(!change)
    }

    const isChange = change ? 'ON' : 'OFF'
    const isColorChange = change ? 'bg-green-500 translate-x-18' : 'bg-red-500 translate-x-0'
    const isColorBackground = change ? 'bg-green-500' : ""

    return(
        <section className="bg-black min-h-screen flex flex-row items-center justify-center">
            <div className={`bg-gray-800 w-40 h-20 p-2 rounded-full shadow-lg border border-gray-700 ${isColorBackground} `} onClick={handleChange}>
                <div className={`bg-amber-300 w-18 h-14 p-2 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 border-5 ${isColorChange}`}>
                    <span className="font-bold text-gray-900 text-sm">{isChange}</span>
                </div>
            </div>
        </section>
    ) 
} 

export default ToggleSwitch;





