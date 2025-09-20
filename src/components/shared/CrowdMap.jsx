import React from 'react';

const CrowdMap = ({ data }) => {
  const getLevelColor = (level) => {
    switch (level) {
      case 'Low':
        return 'green';
      case 'Medium':
        return 'yellow';
      case 'High':
        return 'red';
      default:
        return 'transparent';
    }
  };

  return (
    <div className="crowd-map-container" style={{ position: 'relative', width: '100%', aspectRatio: '16/9', border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden' }}>
      <p style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1, color: '#666' }}>
        [ Placeholder for Interactive Map ]
      </p>
      {data.map((point, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            left: `${point.x}%`,
            top: `${point.y}%`,
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            backgroundColor: getLevelColor(point.level),
            opacity: 0.6,
            transform: 'translate(-50%, -50%)',
            transition: 'all 0.5s ease',
          }}
          title={`Crowd Level: ${point.level}`}
        ></div>
      ))}
      <div className="map-legend" style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(255,255,255,0.8)', padding: '8px', borderRadius: '4px' }}>
        <p style={{ margin: 0, fontWeight: 'bold' }}>Legend:</p>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ backgroundColor: 'green', width: '15px', height: '15px', borderRadius: '50%' }}></span>Low
          <span style={{ backgroundColor: 'yellow', width: '15px', height: '15px', borderRadius: '50%' }}></span>Medium
          <span style={{ backgroundColor: 'red', width: '15px', height: '15px', borderRadius: '50%' }}></span>High
        </div>
      </div>
    </div>
  );
};

export default CrowdMap;