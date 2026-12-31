import React from "react";

export function ClinicLogo({ light = false, showSub = true, className = "" }) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 ${
          light
            ? "bg-white/10 ring-1 ring-white/20"
            : "bg-[#F1ECF8] ring-1 ring-[#E2DAEE]"
        }`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="block"
        >
          {/* Minimalist architectural lotus-smile monogram */}
          <path
            d="M14 4.5C11.4 4.5 9.6 6.2 8.2 7.2C6.8 8.2 4.5 9.3 4.5 13C4.5 17.6 7.5 23.5 10.6 23.5C12.2 23.5 12.9 20.6 14 20.6C15.1 20.6 15.8 23.5 17.4 23.5C20.5 23.5 23.5 17.6 23.5 13C23.5 9.3 21.2 8.2 19.8 7.2C18.4 6.2 16.6 4.5 14 4.5Z"
            stroke={light ? "#F7F5FB" : "#4F3D85"}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle smile arc symbolizing comfort & care */}
          <path
            d="M10.2 13.8C11.2 15.4 12.5 16.2 14 16.2C15.5 16.2 16.8 15.4 17.8 13.8"
            stroke={light ? "#E9A6BA" : "#C45B7A"}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle
            cx="14"
            cy="9.2"
            r="1.3"
            fill={light ? "#9EC6F2" : "#2D66A3"}
          />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display text-[1.15rem] font-medium tracking-[-0.02em] ${
            light ? "text-white" : "text-[#1D1829]"
          }`}
        >
          Sakthi Dental
        </span>
        {showSub && (
          <span
            className={`font-mono text-[0.625rem] uppercase tracking-[0.16em] ${
              light ? "text-[#CBC3DC]" : "text-[#6E6682]"
            }`}
          >
            Clinic · Hosur
          </span>
        )}
      </div>
    </div>
  );
}
