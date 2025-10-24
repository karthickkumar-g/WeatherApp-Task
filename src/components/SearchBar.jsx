import React, { useState } from "react";


const SearchBar = ({ onSearch, defaultValue = "" }) => {
  const [q, setQ] = useState(defaultValue);

  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    onSearch(q.trim());
  };
  return (
    <form className="search" onSubmit={submit}>
      <input
        className="search-input"
        placeholder="Enter city name (e.g., Chennai)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button className="search-btn" type="submit">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
