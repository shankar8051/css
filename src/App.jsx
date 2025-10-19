import React, { useState, useRef, useEffect } from "react";


export default function App() {
  const options = ["Option 1", "Option 2", "Option 3", "Option 4", "Option 5"];
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (option) => {
    if (selected.includes(option)) {
      setSelected(selected.filter((o) => o !== option));
    } else {
      setSelected([...selected, option]);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-dolphin-50 dark:bg-dolphin-950">
      <div className="dropdown" ref={dropdownRef}>
        <div
          className="dropdown-button"
          onClick={() => setOpen(!open)}
        >
          {selected.length > 0 ? selected.join(", ") : "Select option"}
          <span className="ml-2">{open ? "▲" : "▼"}</span>
        </div>

        <div className={`dropdown-menu dropdown-menu-animate ${open ? "open" : ""}`}>
          {options.map((option, idx) => (
            <div
              key={idx}
              className={`dropdown-item ${selected.includes(option) ? "selected" : ""}`}
              onClick={() => toggleOption(option)}
            >
              <input
                type="checkbox"
                checked={selected.includes(option)}
                readOnly
              />
              {option}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
