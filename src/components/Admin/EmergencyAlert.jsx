import React from 'react';
import Card from '../shared/Card.jsx';

const EmergencyAlert = () => {
  const triggerAlert = () => {
    alert("Emergency alert has been broadcast. Proceed with evacuation protocol.");
  };

  return (
    <Card title="Emergency Alert System" icon="🚨">
      <p>Broadcast an immediate emergency alert to all pilgrims and staff.</p>
      <button onClick={triggerAlert} className="btn btn-danger w-full mt-4 emergency-alert-btn">
        Trigger Emergency Alert
      </button>
    </Card>
  );
};

export default EmergencyAlert;