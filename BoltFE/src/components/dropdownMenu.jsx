// components/DropdownMenu.jsx
import React, { useState, useRef, useEffect } from 'react';
import './DropdownMenu.css';

function DropDownMenu() {
  //track if dropdown is open/closed
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="dropdown" ref={dropdownRef}>
      {/* Dropdown button */}
      <button 
        className="dropdown-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        Select Lab:
        <span className={`arrow ${isOpen ? 'up' : ''}`}>▼</span>
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="dropdown-menu">
          <div className="dropdown-item" onClick={() => setIsOpen(false)}>Lab 1</div>
          <div className="dropdown-item" onClick={() => setIsOpen(false)}>Lab 2</div>
          <div className="dropdown-item" onClick={() => setIsOpen(false)}>Lab 3</div>
        </div>
      )}
    </div>
  );
}

export default DropDownMenu;