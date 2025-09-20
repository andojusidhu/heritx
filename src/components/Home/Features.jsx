
import React from 'react';
import Card from '../shared/Card.jsx';

const Features = () => {
  return (
    <section className="features-section container">
      <h2 className="text-center">Key Features</h2>
      <div className="grid grid-3-col">
        <Card 
          title="Crowd Monitoring" 
          description="Real-time density and flow analytics."
          icon="📊"
        />
        <Card 
          title="Virtual Queue" 
          description="Join a virtual line and get real-time updates."
          icon="🎟️"
        />
        <Card 
          title="Emergency Alerts" 
          description="Instant notifications for incidents and safety."
          icon="🚨"
        />
        <Card 
          title="Parking & Traffic" 
          description="Live parking slot availability and traffic alerts."
          icon="🚗"
        />
        <Card
          title="Temple Heritage"
          description="Learn about the history and significance of the temple."
          icon="🏛️"
        />
        <Card
          title="Help Center"
          description="Get quick answers and accessibility support."
          icon="🙏"
        />
      </div>
    </section>
  );
};

export default Features;