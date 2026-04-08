import React from "react";
import { Timer } from "lucide-react";

const TimerDisplay = React.memo(({ time }: { time: string }) => {
    const isQuick = parseInt(time.split(':')[1]) < 10;

    return (
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border-1 ${isQuick ? 'text-red-600 bg-red-50' : 'text-purple-600 bg-purple-50'
            }`}>
            <Timer className="w-4 h-4" />
            <span className={`text-sm font-mono font-bold px-2 py-1 tracking-tight`}>
                {time}
            </span>
        </div>

    );
});

export default TimerDisplay;