import React, { useState } from 'react';
import Card from '../components/shared/Card.jsx';

const HelpPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    { question: "Where are the first-aid centers?", answer: "First-aid centers are located at the main entrance and near the temple courtyard." },
    { question: "Are wheelchairs available?", answer: "Yes, wheelchairs are available at the information desk. Please ask a volunteer for assistance." },
    { question: "How do I report a lost item?", answer: "Lost items can be reported at the main security office near the temple gate." }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="help-page container">
      <h1 className="text-center">Help & Accessibility</h1>
      <section className="contacts-section grid grid-2-col">
        <Card title="Emergency Contacts" icon="📞">
          <p>Police: <strong>100</strong></p>
          <p>Medical: <strong>108</strong></p>
          <p>Temple Security: <strong>+91-XXXXX-XXXXX</strong></p>
        </Card>
        <Card title="Accessibility Guidelines" icon="♿">
          <p>Dedicated ramps for wheelchairs are available. Special seating areas are designated for elderly and differently-abled pilgrims.</p>
        </Card>
      </section>
      <section className="faqs-section" style={{ marginTop: '2rem' }}>
        <h2 className="text-center">FAQs</h2>
        {faqs.map((faq, index) => (
          <div key={index} className="card" style={{ marginBottom: '1rem', cursor: 'pointer' }} onClick={() => toggleFaq(index)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>{faq.question}</h3>
              <span>{openFaq === index ? '▲' : '▼'}</span>
            </div>
            {openFaq === index && <p style={{ marginTop: '10px' }}>{faq.answer}</p>}
          </div>
        ))}
      </section>
    </div>
  );
};

export default HelpPage;