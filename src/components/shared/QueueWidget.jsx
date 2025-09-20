import React, { useState } from 'react';

const QueueWidget = () => {
  const [status, setStatus] = useState('idle');
  const [queueNumber, setQueueNumber] = useState(null);
  const [estimatedWaitTime, setEstimatedWaitTime] = useState(null);

  const joinQueue = () => {
    setStatus('joined');
    setQueueNumber(Math.floor(Math.random() * 500) + 1);
    setEstimatedWaitTime(Math.floor(Math.random() * 60) + 1);
  };

  const cancelQueue = () => {
    setStatus('idle');
    setQueueNumber(null);
    setEstimatedWaitTime(null);
  };

  const renderStatus = () => {
    switch (status) {
      case 'idle':
        return (
          <>
            <p>You are not currently in the virtual queue.</p>
            <button onClick={joinQueue} className="btn btn-primary">Join Queue</button>
          </>
        );
      case 'joined':
        return (
          <>
            <p>Your Queue Number: <strong>{queueNumber}</strong></p>
            <p>Estimated Wait Time: <strong>{estimatedWaitTime} min</strong></p>
            <button onClick={cancelQueue} className="btn btn-secondary">Cancel</button>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="card text-center">
      <h3>Virtual Queue Status</h3>
      {renderStatus()}
    </div>
  );
};

export default QueueWidget;