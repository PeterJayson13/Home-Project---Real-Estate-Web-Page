import React from 'react';
import "../styles/Dropdown.css"; 

const Dropdown = ({ label, options }) => {
  return (
    <div className="dropdown-container">
      <label htmlFor={label} className="dropdown-label">
        {label}
      </label>
      <select id={label} className="dropdown-select">
        {options.map((option, index) => (
          <option key={index} value={option.toLowerCase().replace(' ', '-')}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;