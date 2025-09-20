import React from 'react';

const EmergencyModal = ({ onClose }) => {
  return (
    <div className="emergency-modal-overlay">
      <div className="emergency-modal-content">
        <h2>EMERGENCY ALERT</h2>
        <p>Please remain calm and follow the instructions of the authorities. Proceed to the nearest exit in an orderly manner.</p>
        <button onClick={onClose} className="btn btn-danger">Dismiss</button>
      </div>
    </div>
  );
};

export default EmergencyModal;