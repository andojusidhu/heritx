
// import React from 'react';
// import Card from '../components/shared/Card.jsx';
// import IncidentList from '../components/Admin/IncidentList.jsx';
// import EmergencyAlert from '../components/Admin/EmergencyAlert.jsx';
// import VehicleManagement from '../components/Admin/VehicleManagement.jsx';

// const AdminDashboard = () => {
//   return (
//     <div className="admin-dashboard container">
//       <h1 className="text-center">Admin Dashboard</h1>
//       <section className="widgets-section grid grid-2-col">
//         <EmergencyAlert />
//         <Card title="Pilgrim Notifications" icon="📢">
//           <textarea 
//             className="w-full h-24 p-2 rounded border border-gray-300" 
//             placeholder="Type your message to all pilgrims here..."
//           ></textarea>
//           <button className="btn btn-primary mt-4 w-full">Send Notification</button>
//         </Card>
//         <IncidentList />
//         <Card title="Crowd Density Graph" icon="📊">
//           <p>Mock graph of crowd density over time.</p>
//         </Card>
//         <VehicleManagement />
//         <Card title="Resource Allocation" icon="🚑">
//           <p>Mock resource cards for security and medical staff.</p>
//         </Card>
//       </section>
//     </div>
//   );
// };

// export default AdminDashboard;


// import React, { useState, useEffect } from 'react';
// import Card from '../components/shared/Card.jsx';
// import IncidentList from '../components/Admin/IncidentList.jsx';
// import EmergencyAlert from '../components/Admin/EmergencyAlert.jsx';
// import VehicleManagement from '../components/Admin/VehicleManagement.jsx';

// const AdminDashboard = () => {
//   // State to simulate the live crowd count from CCTV footage
//   const [crowdCount, setCrowdCount] = useState(20);

//   // useEffect to simulate a change in crowd count
//   useEffect(() => {
//     // Simulating a real-time update every 5 seconds
//     const interval = setInterval(() => {
//       // Generate a new random number of people between 5 and 40
//       const newCount = Math.floor(Math.random() * 36) + 5; 
//       // Correctly use the state setter function
//       setCrowdCount(newCount); 
//     }, 5000);

//     // Cleanup function to clear the interval when the component unmounts
//     return () => clearInterval(interval);
//   }, []); // The empty dependency array ensures this effect runs only once

//   // A function to determine density based on count
//   const getDensityStatus = (count) => {
//     if (count > 30) {
//       return 'High';
//     } else if (count >= 10) {
//       return 'Medium';
//     } else {
//       return 'Low';
//     }
//   };

//   const densityStatus = getDensityStatus(crowdCount);
//   const densityClass = `density-status-${densityStatus.toLowerCase()}`;

//   return (
//     <div className="admin-dashboard container">
//       <h1 className="text-center">Admin Dashboard</h1>
//       <section className="widgets-section grid grid-2-col">

//         {/* Live CCTV Footage Section */}
//         <Card title="Live CCTV Footage" icon="📹">
//           <div className="cctv-container">
//             <video className="cctv-video" autoPlay loop muted>
//               <source src="/videos/temple_cctv_20people.mp4" type="video/mp4" />
//               Your browser does not support the video tag.
//             </video>
//             <div className="crowd-overlay">
//               <span className="crowd-count">{crowdCount} people detected</span>
//               <span className={`density-pill ${densityClass}`}>{densityStatus}</span>
//             </div>
//           </div>
//         </Card>

//         <EmergencyAlert />
//         <Card title="Pilgrim Notifications" icon="📢">
//           <textarea 
//             className="w-full h-24 p-2 rounded border border-gray-300" 
//             placeholder="Type your message to all pilgrims here..."
//           ></textarea>
//           <button className="btn btn-primary mt-4 w-full">Send Notification</button>
//         </Card>
//         <IncidentList />
        
//         {/* Crowd Density Graph Card */}
//         <Card title="Crowd Density Graph" icon="📊">
//           <p>Mock graph of crowd density over time.</p>
//         </Card>
        
//         <VehicleManagement />
        
//         {/* Resource Allocation Card */}
//         <Card title="Resource Allocation" icon="🚑">
//           <p>Mock resource cards for security and medical staff.</p>
//         </Card>
//       </section>
//     </div>
//   );
// };

// export default AdminDashboard;


import React, { useState, useEffect } from 'react';
import Card from '../components/shared/Card.jsx';
import IncidentList from '../components/Admin/IncidentList.jsx';
import EmergencyAlert from '../components/Admin/EmergencyAlert.jsx';
import VehicleManagement from '../components/Admin/VehicleManagement.jsx';

const AdminDashboard = () => {
  const [crowdCount, setCrowdCount] = useState(20);
  const [isVideoVisible, setIsVideoVisible] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const newCount = Math.floor(Math.random() * 36) + 5; 
      setCrowdCount(newCount); 
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getDensityStatus = (count) => {
    if (count > 30) {
      return 'High';
    } else if (count >= 10) {
      return 'Medium';
    } else {
      return 'Low';
    }
  };

  const densityStatus = getDensityStatus(crowdCount);
  const densityClass = `density-status-${densityStatus.toLowerCase()}`;

  const toggleVideo = () => {
    setIsVideoVisible(!isVideoVisible);
  };

  return (
    <div className="admin-dashboard container">
      <h1 className="text-center">Admin Dashboard</h1>
      <section className="widgets-section grid grid-2-col">
        <Card title="Live CCTV Footage" icon="📹">
          <div className="cctv-controls">
            <button 
              className="btn btn-primary" 
              onClick={toggleVideo}
            >
              {isVideoVisible ? 'Hide Footage' : 'View Live Feed'}
            </button>
          </div>
          {isVideoVisible && (
            <div className="cctv-container">
              <video className="cctv-video" autoPlay loop muted>
                <source src="/videos/temple_cctv_20people.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="crowd-overlay">
                <span className="crowd-count">{crowdCount} people detected</span>
                <span className={`density-pill ${densityClass}`}>{densityStatus}</span>
              </div>
            </div>
          )}
        </Card>
        <EmergencyAlert />
        <Card title="Pilgrim Notifications" icon="📢">
          <textarea 
            className="w-full h-24 p-2 rounded border border-gray-300" 
            placeholder="Type your message to all pilgrims here..."
          ></textarea>
          <button className="btn btn-primary mt-4 w-full">Send Notification</button>
        </Card>
        <IncidentList />
        <Card title="Crowd Density Graph" icon="📊">
          <p>Mock graph of crowd density over time.</p>
        </Card>
        <VehicleManagement />
        <Card title="Resource Allocation" icon="🚑">
          <p>Mock resource cards for security and medical staff.</p>
        </Card>
      </section>
    </div>
  );
};

export default AdminDashboard;