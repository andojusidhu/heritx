import React from 'react';
import QueueWidget from '../components/shared/QueueWidget.jsx';
import Card from '../components/shared/Card.jsx';

const TicketsPage = () => {
  return (
    <div className="tickets-page container">
      <h1 className="text-center">Virtual Queue & Tickets</h1>
      <section className="queue-section">
        <QueueWidget />
      </section>
      <section className="faq-section" style={{ marginTop: '2rem' }}>
        <h2 className="text-center">How It Works</h2>
        <div className="grid grid-2-col">
          <Card title="1. Join the Queue" description="Enter your details to get a virtual token." icon="📝" />
          <Card title="2. Get Notified" description="We will notify you when it's your turn to enter." icon="🔔" />
          <Card title="3. Enter Peacefully" description="Show your token at the entrance for smooth access." icon="✅" />
        </div>
      </section>
    </div>
  );
};

export default TicketsPage;