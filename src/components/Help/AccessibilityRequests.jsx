import React, { useState } from 'react';
import Card from '../shared/Card.jsx';

const AccessibilityRequests = () => {
  const [requestSent, setRequestSent] = useState(false);

  const handleRequest = () => {
    // In a real app, this would send a request to a backend.
    setRequestSent(true);
    setTimeout(() => setRequestSent(false), 5000); // Reset after 5 seconds
  };

  return (
    <Card title="Ramp/Elevator Assistance" icon="♿">
      <p>Request assistance for using ramps or elevators. A volunteer will be notified.</p>
      {requestSent ? (
        <p className="text-green-600 font-bold mt-2">Request Sent! A volunteer is on their way.</p>
      ) : (
        <button onClick={handleRequest} className="btn btn-primary w-full mt-4">
          Request Assistance
        </button>
      )}
    </Card>
  );
};

export default AccessibilityRequests;