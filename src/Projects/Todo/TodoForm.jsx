import { useState } from "react";

function TodoForm({ onAddTodo }) {

    const [inputValue, setInputValue] = useState({
        id: "",
        content: "",
        checked: false
    });

    const handleInputChange = (value) => {
        setInputValue({
            id: value,
            content: value,
            checked: false
        });
    };

    const handleFormSubmit = (event) => {
        event.preventDefault();

        onAddTodo(inputValue);

        setInputValue({
            id: "",
            content: "",
            checked: false
        });
    };

    return (
        <section className="mt-5 sm:mt-6">

            <form onSubmit={handleFormSubmit}>

                <div className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-black/35 p-1 backdrop-blur-lg sm:p-1.5">

                    <input
                        type="text"
                        placeholder="Add a new task..."
                        className="h-9 min-w-0 flex-1 bg-transparent px-3 text-sm text-white outline-none placeholder:text-slate-600 sm:h-10 sm:px-3.5"
                        value={inputValue.content}
                        onChange={(event) =>
                            handleInputChange(event.target.value)
                        }
                    />

                    <button
                        type="submit"
                        className="h-9 shrink-0 cursor-pointer rounded-lg bg-white px-4 text-[11px] font-semibold text-slate-900 transition hover:bg-slate-200 sm:h-10 sm:px-5 sm:text-xs"
                    >
                        Add
                    </button>

                </div>

            </form>

        </section>
    );
}

export default TodoForm;