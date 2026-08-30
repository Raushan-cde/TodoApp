function EventPropagation() {

    const handleGrandparent = () => {
        console.log("Grandparent clicked");
    };

    const handleParent = () => {
        console.log("Parent clicked");
    };

    const handleChild = (event) => {
        // console.log(event)
        event.stopPropagation()
        console.log("Child clicked");

    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950">

            {/* Grandparent */}
            <div
                onClickCapture={handleGrandparent}
                className="w-96 h-96 bg-purple-700 rounded-3xl flex flex-col items-center justify-center"
            >
                <h1 className="text-white text-2xl font-bold mb-6">
                    Grandparent
                </h1>

                {/* Parent */}
                <div
                    onClickCapture={handleParent}
                    className="w-72 h-72 bg-blue-600 rounded-3xl flex flex-col items-center justify-center"
                >
                    <h2 className="text-white text-xl font-bold mb-6">
                        Parent
                    </h2>

                    {/* Child */}
                    <button
                       onClickCapture={handleChild}
                        className="w-32 h-32 bg-red-500 rounded-2xl text-white font-bold text-xl hover:scale-105 transition-transform"
                    >
                        Child
                    </button>

                </div>
            </div>

        </div>
    );
}

export default EventPropagation;