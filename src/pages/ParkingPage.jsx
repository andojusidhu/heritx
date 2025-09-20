import React from 'react';
import Card from '../components/shared/Card.jsx';
import parkingData from '../mockData/parking.json';

const ParkingPage = () => {
  const getStatusColor = (status) => {
    return status === 'Full' ? 'var(--error-red)' : 'green';
  };

  return (
    <div className="parking-page container">
      <h1 className="text-center">Parking & Traffic</h1>
      <section className="parking-lots grid grid-3-col">
        {parkingData.map(lot => (
          <Card key={lot.id} title={lot.lotName} icon="🚗">
            <h3 style={{ color: getStatusColor(lot.status) }}>{lot.status}</h3>
            <p>Available Slots: {lot.availableSlots}</p>
          </Card>
        ))}
      </section>
      <section className="traffic-alerts" style={{ marginTop: '2rem' }}>
        <Card title="Traffic Alert" icon="🚦">
          <p>Heavy traffic expected on the main access road due to an event. Please use alternative routes.</p>
        </Card>
      </section>
    </div>
  );
};

export default ParkingPage;