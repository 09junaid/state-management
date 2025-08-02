import React from "react";

const SearchBar = ({ placeholder = "Search...", value, onChange, className = "" }) => {
  return (
    <section
      className={`flex items-center border border-gray-300 rounded-md overflow-hidden ${className}`}
    >
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </section>
  );
};

export default SearchBar;
