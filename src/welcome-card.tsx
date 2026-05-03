import React from 'react';

const WelcomeCard = () => {
  // These styles make it look like the dark card in your screenshot
  const cardStyle = {
    backgroundColor: '#0d1117',
    color: '#ffffff',
    padding: '24px',
    borderRadius: '12px',
    maxWidth: '400px',
    margin: '20px',
    fontFamily: 'sans-serif',
    border: '1px solid #30363d'
  };

  const eyebrowStyle = {
    color: '#ff7b72', 
    fontSize: '0.8rem',
    fontWeight: 'bold',
    textTransform: 'uppercase' as const
  };

  return (
    <div className="card" style={cardStyle}>
      <p className="eyebrow" style={eyebrowStyle}>SELISE × Pelsung</p>
      <h2>Welcome to React</h2>
      <p style={{ color: '#8b949e' }}>Today we build our first component.</p>
    </div>
  );
};

export default WelcomeCard;