import { useState } from "react";

import List from "./List";
import Form from "./Form";
import DateTime from "./Datetime";

import {
    getLocalStorageTodoData,
    setLocalStorageTodoData
} from "./LocalStorage";

function PracticeTodo() {

    const [task, setTask] = useState(() => getLocalStorageTodoData());

    const handleFormSubmit = (inputValue) => {
        const { id, content, checked } = inputValue;

        if (!content) return;

        const ifTodoContentMatched = task.find(
            (currTask) => currTask.content === content
        );

        if (ifTodoContentMatched) return;

        setTask((prevTask) => [
            ...prevTask,
            { id, content, checked }
        ]);
    };

    // Handling Clear Button
    const handleClearButton = () => {
        setTask([]);
    };

    // Handling Delete
    const handleDeleteButton = (value) => {
        const updatedTask = task.filter(
            (currTask) => currTask.id !== value.id
        );

        setTask(updatedTask);
    };

    // Handle Checked
    const handleCheckTodo = (value) => {
        const updatedTask = task.map((currTask) => {

            if (currTask.id === value.id) {
                return {
                    ...currTask,
                    checked: !currTask.checked
                };
            }

            return currTask;
        });

        setTask(updatedTask);
    };

    // LocalStorage
    setLocalStorageTodoData(task);

    return (
        <section
            className="relative min-h-screen overflow-x-hidden bg-cover bg-center bg-no-repeat px-4 py-7 sm:px-6 sm:py-10 md:py-12"
            style={{
backgroundImage:
    "url('https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=3840&q=95')"
            }}
        >

            {/* Background */}
            <div className="absolute inset-0 bg-slate-950/80"></div>
            <div className="absolute inset-0 bg-gradient-b from-slate-950/20 via-slate-950/55 to-slate-950"></div>

            <div className="relative z-10 mx-auto w-full max-w-xl">

                {/* Header */}
                <header className="text-center">

                    <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-slate-400 sm:text-[10px]">
                        Personal Productivity
                    </p>

                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                        My TodoList<span className="text-slate-500">.</span>
                    </h1>

                    <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-slate-400">
                        Focus on what matters.
                    </p>

                </header>

                <DateTime />

                <Form onAddTodo={handleFormSubmit} />

                {/* Tasks */}
                <section className="mt-6 sm:mt-7">

                    <div className="mb-3 flex items-end justify-between px-1">

                        <div>
                            <p className="text-sm font-semibold text-white">
                                Tasks
                            </p>

                            <p className="mt-0.5 text-[10px] text-slate-500 sm:text-[11px]">
                                Keep moving forward.
                            </p>
                        </div>

                        <p className="text-[10px] text-slate-500 sm:text-[11px]">
                            {task.length} total
                        </p>

                    </div>

                    <ul className="space-y-2">

                        {task.map((currTask, index) => {

                            return (
                                <List
                                    key={currTask.id}
                                    index={index}
                                    data={currTask}
                                    checked={currTask.checked}
                                    onHandleCheckedTodo={handleCheckTodo}
                                    onhandleDeleteTodo={handleDeleteButton}
                                />
                            );

                        })}

                    </ul>

                </section>

                {/* Clear */}
                <div className="mt-5 flex justify-center">

                    <button
                        className="cursor-pointer rounded-lg border border-red-400/15 bg-red-400/5 px-4 py-2 text-[11px] font-medium text-red-400 transition hover:bg-red-400/10 sm:text-xs"
                        onClick={handleClearButton}
                    >
                        Clear All Tasks
                    </button>

                </div>

            </div>

        </section>
    );
}

export default PracticeTodo;