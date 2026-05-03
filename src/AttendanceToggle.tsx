import React, { useState } from 'react';

interface AttendanceProps {
  name: string;
}

const AttendanceToggle: React.FC<AttendanceProps> = ({ name }) => {
  const [isPresent, setIsPresent] = useState<boolean>(false);

  const handleToggle = () => {
    setIsPresent(!isPresent);
  };

  // Dynamic styles
  const buttonStyle: React.CSSProperties = {
    backgroundColor: isPresent ? '#22c55e' : '#ef4444', // Green vs Red
    color: 'white',
    padding: '12px 24px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease',
    minWidth: '150px'
  };

  return (
    <div style={{ margin: '10px', textAlign: 'center' }}>
      <div style={{ marginBottom: '5px', color: '#374151' }}>{name}</div>
      <button onClick={handleToggle} style={buttonStyle}>
        {isPresent ? "Present" : "Absent"}
      </button>
    </div>
  );
};

export default AttendanceToggle;