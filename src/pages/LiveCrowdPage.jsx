import React from 'react';
import Card from '../components/shared/Card.jsx';
import CrowdMap from '../components/shared/CrowdMap.jsx';
import crowdStats from '../mockData/crowdStats.json';

const LiveCrowdPage = () => {
  return (
    <div className="live-crowd-page container">
      <h1 className="text-center">Live Crowd Status</h1>
      <section className="stats-section grid grid-2-col">
        <Card title="Current Wait Time" icon="⏳">
          <h3>{crowdStats.currentWaitTime}</h3>
        </Card>
        <Card title="Density Level" icon="🧍">
          <h3>{crowdStats.densityLevel}</h3>
        </Card>
        <Card title="Crowd Forecast" icon="📈">
          <h3>{crowdStats.crowdForecast}</h3>
        </Card>
      </section>
      <section className="map-section" style={{ marginTop: '2rem' }}>
        <h2 className="text-center">Temple Map</h2>
        <CrowdMap data={crowdStats.heatmapData} />
      </section>
    </div>
  );
};

export default LiveCrowdPage;