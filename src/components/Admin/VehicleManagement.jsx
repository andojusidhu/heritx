import React from 'react';
import Card from '../shared/Card.jsx';

const VehicleManagement = () => {
  return (
    <Card title="Integrated Vehicle Management" icon="🚗">
      <p>Monitor and manage accessible vehicles for pilgrim assistance.</p>
      <ul className="list-disc list-inside mt-2">
        <li>Vehicle 1: Available (Driver: Ram)</li>
        <li>Vehicle 2: In Use (Pilgrim: Sita)</li>
        <li>Vehicle 3: Available (Driver: Ganesh)</li>
      </ul>
      <button className="btn btn-secondary w-full mt-4">Dispatch Vehicle</button>
    </Card>
  );
};

export default VehicleManagement;
