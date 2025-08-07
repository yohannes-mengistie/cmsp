
import React from "react";
const types = ["All", "Broker", "Dealer", "Adviser", "Custodian"];

interface FilterBarProps{
    selected:string;
    setSelected:(type:string)=>void
}

export default function FilterBar({ selected, setSelected }:FilterBarProps) {
  return (
    <div className="text-gray-900 mb-4 flex gap-2 flex-wrap">
      {types.map(type => (
        <button
          key={type}
          onClick={() => setSelected(type)}
          className={`px-4 py-1 border rounded ${
            selected === type ? "bg-blue-600 text-white" : "bg-gray-100"
          }`}
        >
          {type}
        </button>
      ))}
    </div>
  );
}