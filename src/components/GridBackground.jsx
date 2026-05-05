import React from "react";

export default function GridBackground({ className = "" }) {
    return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        <div className="absolute inset-0 grid-bg"></div>
        <div className="grid-bg-fade"></div>
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-sky-500/5 blur-[120px]"></div>
    <div className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-indigo-500/5 blur-[120px]"></div>
    </div>
    );
} 

