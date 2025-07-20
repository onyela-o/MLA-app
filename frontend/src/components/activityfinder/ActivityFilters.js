import React from "react";

const ActivityFilters = ({ filters, onChange }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onChange({
      ...filters,
      [name]: value,
    });
  };

  const inputStyle = {
    padding: "0.5rem 1rem",
    borderRadius: "0.5rem",
    border: "1px solid #ccc",
    fontSize: "1rem",
    backgroundColor: "#f5f0fb",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    fontFamily: "'Inter', sans-serif",
  };

  const containerStyle = {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "0.75rem",
    marginBottom: "1.5rem",
  };

  return (
    <div style={containerStyle}>
      <input
        type="text"
        name="query"
        placeholder="Search by title..."
        value={filters.query}
        onChange={handleInputChange}
        style={{ ...inputStyle, flexGrow: 1 }}
      />
      <select
        name="category"
        value={filters.category}
        onChange={handleInputChange}
        style={inputStyle}
      >
        <option value="">All Categories</option>
        <option value="Yoga">Yoga</option>
        <option value="Pilates">Pilates</option>
        <option value="Dance">Dance</option>
        <option value="Strength">Strength</option>
        <option value="Sport">Sport</option>
      </select>
      <select name="day" value={filters.day} onChange={handleInputChange} style={inputStyle}>
        <option value="">All Days</option>
        <option value="Monday">Monday</option>
        <option value="Tuesday">Tuesday</option>
        <option value="Wednesday">Wednesday</option>
        <option value="Thursday">Thursday</option>
        <option value="Friday">Friday</option>
        <option value="Saturday">Saturday</option>
        <option value="Sunday">Sunday</option>
      </select>
    </div>
  );
};

export default ActivityFilters;
