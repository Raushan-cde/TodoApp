import { useState } from "react";

function IncrementButton() {

    const [count, setCount] = useState(0);

    const handleButtonClick = () => {
        setCount(count + 1);
    };

    return (
        <section className="min-h-screen bg-gray-500 flex flex-col items-center justify-center gap-5">

            <h1 className="bg-amber-400 px-5 py-3 text-2xl font-bold">
                Count: {count}
            </h1>

            <button
                onClick={handleButtonClick}
                className="bg-amber-900 text-white px-5 py-3 rounded-lg hover:bg-amber-800"
            >
                Increment
            </button>

        </section>
    );
}

export default IncrementButton;