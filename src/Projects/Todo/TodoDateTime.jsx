import { useState } from "react";

function TodoDateTime() {

    const [dateTime, setDateTime] = useState("");

    setInterval(() => {
        const now = new Date();
        const formattedDate = now.toLocaleDateString();
        const formattedTime = now.toLocaleTimeString();

        setDateTime(`${formattedDate} - ${formattedTime}`);
    }, 1000);

    return (
        <div className="mt-6 sm:mt-7">

            <div className="rounded-xl border border-white/10 bg-black/30 px-3.5 py-3 backdrop-blur-lg sm:px-4">

                <div className="flex items-center justify-between gap-3">

                    <div className="min-w-0">

                        <p className="text-[9px] uppercase tracking-[0.18em] text-slate-500">
                            Date & Time
                        </p>

                        <p className="mt-1 truncate text-[11px] font-medium text-slate-200 sm:text-xs">
                            {dateTime}
                        </p>

                    </div>

                    <div className="h-7 w-px shrink-0 bg-white/10"></div>

                    <div className="shrink-0 text-right">

                        <p className="text-[9px] uppercase tracking-[0.18em] text-slate-500">
                            Status
                        </p>

                        <div className="mt-1 flex items-center justify-end gap-1.5">

                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>

                            <p className="text-[11px] font-medium text-emerald-400 sm:text-xs">
                                Active
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default TodoDateTime;