import React from 'react';
import "../styles/Dropdown.css";

const TextInput = ({ label, placeholder, hideLabel }) => {
  return (
    <div className="dropdown-container">
      {!hideLabel && (
        <label htmlFor={label} className="dropdown-label">
          {label}
        </label>
      )}
      <input 
        type="text" 
        id={label} 
        className="dropdown-select text-input-override"
        placeholder={placeholder} 
      />
    </div>
  );
};

export default TextInput;