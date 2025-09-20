import React from 'react';
import incidents from '../../mockData/incidents.json';
import Card from '../shared/Card.jsx';

const IncidentList = () => {
  const activeIncidents = incidents.filter(i => i.status === 'Active');
  return (
    <Card title="Active Incidents" icon="🚨">
      {activeIncidents.length > 0 ? (
        <ul>
          {activeIncidents.map(incident => (
            <li key={incident.id} style={{ marginBottom: '10px' }}>
              <strong>{incident.type}</strong> at {incident.location}
            </li>
          ))}
        </ul>
      ) : (
        <p>No active incidents at the moment.</p>
      )}
    </Card>
  );
};

export default IncidentList;