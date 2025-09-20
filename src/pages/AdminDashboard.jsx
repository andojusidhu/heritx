// // import React from 'react';
// // import Card from '../components/shared/Card.jsx';
// // import IncidentList from '../components/Admin/IncidentList.jsx';

// // const AdminDashboard = () => {
// //   return (
// //     <div className="admin-dashboard container">
// //       <h1 className="text-center">Admin Dashboard</h1>
// //       <section className="widgets-section grid grid-2-col">
// //         <Card title="CCTV Feeds" icon="📹">
// //           <p>Mock CCTV previews here.</p>
// //         </Card>
// //         <Card title="Crowd Density Graph" icon="📊">
// //           <p>Mock graph of crowd density over time.</p>
// //         </Card>
// //         <IncidentList />
// //         <Card title="Resource Allocation" icon="🚑">
// //           <p>Mock resource cards for security and medical staff.</p>
// //         </Card>
// //       </section>
// //     </div>
// //   );
// // };

// // export default AdminDashboard;



import React from 'react';
import Card from '../components/shared/Card.jsx';
import IncidentList from '../components/Admin/IncidentList.jsx';
import EmergencyAlert from '../components/Admin/EmergencyAlert.jsx';
import VehicleManagement from '../components/Admin/VehicleManagement.jsx';

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard container">
      <h1 className="text-center">Admin Dashboard</h1>
      <section className="widgets-section grid grid-2-col">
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




// import React, { useState } from 'react';
// import Card from '../shared/Card.jsx';

// const AccessibilityRequests = () => {
//   const [requestSent, setRequestSent] = useState(false);

//   const handleRequest = () => {
//     // In a real app, this would send a request to a backend.
//     setRequestSent(true);
//     setTimeout(() => setRequestSent(false), 5000); // Reset after 5 seconds
//   };

//   return (
//     <Card title="Ramp/Elevator Assistance" icon="♿">
//       <p>Request assistance for using ramps or elevators. A volunteer will be notified.</p>
//       {requestSent ? (
//         <p className="text-green-600 font-bold mt-2">Request Sent! A volunteer is on their way.</p>
//       ) : (
//         <button onClick={handleRequest} className="btn btn-primary w-full mt-4">
//           Request Assistance
//         </button>
//       )}
//     </Card>
//   );
// };

// export default AccessibilityRequests;