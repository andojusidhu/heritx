// import React from 'react';
// import QueueWidget from '../components/shared/QueueWidget.jsx';
// import Card from '../components/shared/Card.jsx';

// const TicketsPage = () => {
//   return (
//     <div className="tickets-page container">
//       <h1 className="text-center">Virtual Queue & Tickets</h1>
//       <section className="queue-section">
//         <QueueWidget />
//       </section>
//       <section className="faq-section" style={{ marginTop: '2rem' }}>
//         <h2 className="text-center">How It Works</h2>
//         <div className="grid grid-2-col">
//           <Card title="1. Join the Queue" description="Enter your details to get a virtual token." icon="📝" />
//           <Card title="2. Get Notified" description="We will notify you when it's your turn to enter." icon="🔔" />
//           <Card title="3. Enter Peacefully" description="Show your token at the entrance for smooth access." icon="✅" />
//         </div>
//       </section>
//     </div>
//   );
// };

// export default TicketsPage;


// import React from 'react';
// import QueueWidget from '../components/shared/QueueWidget.jsx';
// import Card from '../components/shared/Card.jsx';

// const TicketsPage = () => {
//   return (
//     <div className="tickets-page container">
//       <h1 className="text-center">Virtual Queue & Tickets</h1>
//       <section className="queue-section">
//         <QueueWidget />
//       </section>

//       {/* New section for ticket booking */}
//       <section className="booking-section" style={{ marginTop: '3rem' }}>
//         <h2 className="text-center">Book Your Spot</h2>
//         <div className="grid grid-2-col booking-options">
//           <Card title="Fast Track" icon="🚀">
//             <p>Skip the long queues and get priority access. Perfect for a quick visit.</p>
//             <button className="btn btn-primary mt-4 w-full">Book Fast Track</button>
//           </Card>
//           <Card title="Regular Access" icon="🚶">
//             <p>Join the standard queue. No extra charges, suitable for all pilgrims.</p>
//             <button className="btn btn-secondary mt-4 w-full">Join Regular Queue</button>
//           </Card>
//         </div>
//       </section>

//       <section className="faq-section" style={{ marginTop: '2rem' }}>
//         <h2 className="text-center">How It Works</h2>
//         <div className="grid grid-2-col">
//           <Card title="1. Join the Queue" description="Enter your details to get a virtual token." icon="📝" />
//           <Card title="2. Get Notified" description="We will notify you when it's your turn to enter." icon="🔔" />
//           <Card title="3. Enter Peacefully" description="Show your token at the entrance for smooth access." icon="✅" />
//         </div>
//       </section>
//     </div>
//   );
// };

// export default TicketsPage;

import React, { useState } from 'react';
import QueueWidget from '../components/shared/QueueWidget.jsx';
import Card from '../components/shared/Card.jsx';

const TicketsPage = () => {
  // State to manage which ticket type is selected and show the form
  const [selectedTicket, setSelectedTicket] = useState(null);

  const handleBookClick = (ticketType) => {
    setSelectedTicket(ticketType);
  };

  const getCost = (ticketType) => {
    return ticketType === 'fastTrack' ? 200 : 0;
  };

  return (
    <div className="tickets-page container">
      <h1 className="text-center">Virtual Queue & Tickets</h1>
      <section className="queue-section">
        <QueueWidget />
      </section>

      {/* New section for ticket booking */}
      <section className="booking-section" style={{ marginTop: '3rem' }}>
        <h2 className="text-center">Book Your Spot</h2>
        
        {/* Conditional rendering for the booking form */}
        {selectedTicket ? (
          <Card title={`Booking for ${selectedTicket === 'fastTrack' ? 'Fast Track' : 'Regular Access'}`} icon="🎟️">
            <div className="booking-form">
              <p>
                Please provide your details to complete your booking.
                The cost for this ticket is **₹{getCost(selectedTicket)}** per person.
              </p>
              <form>
                <div className="form-group">
                  <label htmlFor="name">Full Name:</label>
                  <input type="text" id="name" placeholder="Enter your full name" className="w-full" />
                </div>
                <div className="form-group mt-4">
                  <label htmlFor="email">Email:</label>
                  <input type="email" id="email" placeholder="Enter your email" className="w-full" />
                </div>
                <div className="form-group mt-4">
                  <label htmlFor="phone">Phone Number:</label>
                  <input type="tel" id="phone" placeholder="Enter your phone number" className="w-full" />
                </div>
                <div className="form-group mt-4">
                  <label htmlFor="count">Number of People:</label>
                  <input type="number" id="count" placeholder="1" defaultValue="1" min="1" className="w-full" />
                </div>
                <button type="submit" className="btn btn-primary mt-6 w-full">
                  Confirm Booking
                </button>
              </form>
            </div>
          </Card>
        ) : (
          <div className="grid grid-2-col booking-options">
            <Card title="Fast Track" icon="🚀">
              <p>Skip the long queues and get priority access. Perfect for a quick visit. Cost: ₹200 per person.</p>
              <button 
                className="btn btn-primary mt-4 w-full"
                onClick={() => handleBookClick('fastTrack')}
              >
                Book Fast Track
              </button>
            </Card>
            <Card title="Regular Access" icon="🚶">
              <p>Join the standard queue. No extra charges, suitable for all pilgrims.</p>
              <button 
                className="btn btn-secondary mt-4 w-full"
                onClick={() => handleBookClick('regular')}
              >
                Join Regular Queue
              </button>
            </Card>
          </div>
        )}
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