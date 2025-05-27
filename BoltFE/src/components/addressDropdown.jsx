import React, { useState, useRef, useEffect } from 'react';
import labAPI from '../api/labAPI';
import './css/DropdownMenu.css';

function DropDownMenu({ onLabSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLab, setSelectedLab] = useState('Select Lab');
  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const fetchLabs = async () => {
      try {
        setLoading(true);
        const data = await labAPI.getAllLabs();
        setLabs(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching labs:', err);
        setLoading(false);
      }
    };

    fetchLabs();
  }, []);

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

  // Handle dropdown button click - prevent form submission
  const handleDropdownClick = (e) => {
    e.preventDefault(); // Prevent form submission
    setIsOpen(!isOpen);
  };

  const handleLabSelect = (lab) => {
    setSelectedLab(lab.name);
    setIsOpen(false);
    if (onLabSelect) {
      onLabSelect(lab);
    }
  };

  return (
    <div className="dropdown" ref={dropdownRef}>
      <button 
        type="button" // Explicitly set type to button to prevent form submission
        className="dropdown-button"
        onClick={handleDropdownClick} // Use the new handler
        disabled={loading}
      >
        {loading ? 'Loading...' : selectedLab}
        <span className={`arrow ${isOpen ? 'up' : ''}`}>▼</span>
      </button>

      {isOpen && (
        <div className="dropdown-menu">
          {labs.map((lab) => (
            <div 
              key={lab.id} 
              className="dropdown-item" 
              onClick={() => handleLabSelect(lab)}
            >
              {lab.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DropDownMenu;