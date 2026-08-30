import { MdCheck, MdDeleteForever } from "react-icons/md";

function TodoList({
    index,
    data,
    checked,
    onhandleDeleteTodo,
    onHandleCheckedTodo
}) {
    return (
        <li
            className={`flex min-w-0 items-center gap-3 rounded-xl border px-3 py-3 transition-all duration-200 sm:px-4 ${
                checked
                    ? "border-emerald-400/20 bg-emerald-400/5"
                    : "border-white/10 bg-black/30 hover:border-white/20 hover:bg-black/40"
            }`}
        >
            {/* Number */}
            <span className="w-5 shrink-0 text-center font-mono text-[11px] text-slate-500">
                {String(index + 1).padStart(2, "0")}
            </span>

            {/* Task */}
            <span
                className={`min-w-0 flex-1 text-sm leading-5 sm:text-[14px] ${
                    checked
                        ? "text-slate-500 line-through"
                        : "font-medium text-slate-200"
                }`}
            >
                {data.content}
            </span>

            {/* Check */}
            <button
                type="button"
                className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-all duration-200 sm:h-9 sm:w-9 ${
                    checked
                        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                        : "border-white/10 bg-white/5 text-slate-500 hover:border-emerald-400/25 hover:bg-emerald-400/10 hover:text-emerald-400"
                }`}
                onClick={() => onHandleCheckedTodo(data)}
            >
                <MdCheck size={17} />
            </button>

            {/* Delete */}
            <button
                type="button"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-500 transition-all duration-200 hover:border-red-400/25 hover:bg-red-400/10 hover:text-red-400 sm:h-9 sm:w-9"
                onClick={() => onhandleDeleteTodo(data)}
            >
                <MdDeleteForever size={17} />
            </button>
        </li>
    );
}

export default TodoList;