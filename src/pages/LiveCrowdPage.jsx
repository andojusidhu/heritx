// // import React from 'react';
// // import Card from '../components/shared/Card.jsx';
// // import CrowdMap from '../components/shared/CrowdMap.jsx';
// // import crowdStats from '../mockData/crowdStats.json';

// // const LiveCrowdPage = () => {
// //   return (
// //     <div className="live-crowd-page container">
// //       <h1 className="text-center">Live Crowd Status</h1>
// //       <section className="stats-section grid grid-2-col">
// //         <Card title="Current Wait Time" icon="⏳">
// //           <h3>{crowdStats.currentWaitTime}</h3>
// //         </Card>
// //         <Card title="Density Level" icon="🧍">
// //           <h3>{crowdStats.densityLevel}</h3>
// //         </Card>
// //         <Card title="Crowd Forecast" icon="📈">
// //           <h3>{crowdStats.crowdForecast}</h3>
// //         </Card>
// //       </section>
// //       <section className="map-section" style={{ marginTop: '2rem' }}>
// //         <h2 className="text-center">Temple Map</h2>
// //         <CrowdMap data={crowdStats.heatmapData} />
// //       </section>
// //     </div>
// //   );
// // };

// // export default LiveCrowdPage;

// import React from 'react';
// import Card from '../components/shared/Card.jsx';
// import CrowdMap from '../components/shared/CrowdMap.jsx';
// import DwarkaMap from '../components/shared/DwarkaMap.jsx'; // New import
// import crowdStats from '../mockData/crowdStats.json';

// const LiveCrowdPage = () => {
//   return (
//     <div className="live-crowd-page container">
//       <h1 className="text-center">Live Crowd Status</h1>
//       <section className="stats-section grid grid-2-col">
//         <Card title="Current Wait Time" icon="⏳">
//           <h3>{crowdStats.currentWaitTime}</h3>
//         </Card>
//         <Card title="Density Level" icon="🧍">
//           <h3>{crowdStats.densityLevel}</h3>
//         </Card>
//         <Card title="Crowd Forecast" icon="📈">
//           <h3>{crowdStats.crowdForecast}</h3>
//         </Card>
//       </section>
//       <section className="map-section" style={{ marginTop: '2rem' }}>
//         <h2 className="text-center">Temple Map</h2>
//         <CrowdMap data={crowdStats.heatmapData} />
//       </section>
      
//       {/* New section for the Dwarka location map */}
//       <section className="dwarka-map-section" style={{ marginTop: '2rem' }}>
//         <h2 className="text-center">Location Map: Dwarka</h2>
//         <DwarkaMap />
//       </section>

//     </div>
//   );
// };

// export default LiveCrowdPage;



// import React from 'react';
// import Card from '../components/shared/Card.jsx';
// // No longer importing CrowdMap as we're replacing it with a static image
// import CrowdMap from '../components/shared/CrowdMap.jsx'; 
// import DwarkaMap from '../components/shared/DwarkaMap.jsx'; 
// import crowdStats from '../mockData/crowdStats.json';

// const LiveCrowdPage = () => {
//   const templeMapImageUrl = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiUGNBck7W8VVRePrCDWsEFNw1k1XF14y23kCYRdj9N3xKFBu2maUZxUkHTIV_5nMBGOGhYUsiZwWPFkKoRAE7rgXRVqhTSEW2RkSLsW3Gkr_ZQhExUeajNKHWAEhbUQbvUYCYUGtnocT2qh4CwHbgldk3B-wqYj9sWIHYrQinNsIOvLY6oDaULQ5Y8/s800/dwarka-city-map.jpg";

//   const mapImageStyle = {
//     width: '100%',
//     maxWidth: '800px', // Optional: Cap the max width for better presentation
//     height: 'auto',
//     borderRadius: '8px',
//     boxShadow: 'var(--shadow-md)', // Apply existing shadow style
//     display: 'block', // Ensures it behaves like a block element for margin auto
//     margin: '0 auto', // Center the image
//   };

//   return (
//     <div className="live-crowd-page container">
//       <h1 className="text-center">Live Crowd Status</h1>
//       <section className="stats-section grid grid-2-col">
//         <Card title="Current Wait Time" icon="⏳">
//           <h3>{crowdStats.currentWaitTime}</h3>
//         </Card>
//         <Card title="Density Level" icon="🧍">
//           <h3>{crowdStats.densityLevel}</h3>
//         </Card>
//         <Card title="Crowd Forecast" icon="📈">
//           <h3>{crowdStats.crowdForecast}</h3>
//         </Card>
//       </section>
      
//       {/* Temple Map section updated to use the static image */}
//       <section className="map-section" style={{ marginTop: '2rem' }}>
//         <h2 className="text-center">Temple Map</h2>
//         <img
//           src={templeMapImageUrl}
//           alt="Dwarka City Map"
//           style={mapImageStyle}
//         />
//         <p className="text-center" style={{ marginTop: 'var(--space-sm)', fontSize: '0.85em', color: 'var(--dark-text)' }}>
//           (This map provides an overview of Dwarka city and its key areas.)
//         </p>
//       </section>
      
//       {/* Existing section for the Dwarka location map using the DwarkaMap component */}
//       <section className="dwarka-map-section" style={{ marginTop: '2rem' }}>
//         <h2 className="text-center">Detailed Location Map: Dwarka</h2>
//         <DwarkaMap /> {/* This component will still show the previous generated map or your custom implementation */}
//       </section>
//     </div>
//   );
// };

// export default LiveCrowdPage;

import React from 'react';
import Card from '../components/shared/Card.jsx';
// Removed as we are using a static image instead
// import CrowdMap from '../components/shared/CrowdMap.jsx';
// No longer importing DwarkaMap as we've removed that section
// import DwarkaMap from '../components/shared/DwarkaMap.jsx'; 
import crowdStats from '../mockData/crowdStats.json';

const LiveCrowdPage = () => {
const templeMapImageUrl = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiUGNBck7W8VVRePrCDWsEFNw1k1XF14y23kCYRdj9N3xKFBu2maUZxUkHTIV_5nMBGOGhYUsiZwWPFkKoRAE7rgXRVqhTSEW2RkSLsW3Gkr_ZQhExUeajNKHWAEhbUQbvUYCYUGtnocT2qh4CwHbgldk3B-wqYj9sWIHYrQinNsIOvLY6oDaULQ5Y8/s800/dwarka-city-map.jpg";

const mapImageStyle = {
width: '100%',
maxWidth: '800px',
height: 'auto',
 borderRadius: '8px',
 boxShadow: 'var(--shadow-md)',
 display: 'block',
 margin: '0 auto',
 };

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

 {/* Temple Map section updated to use the static image */}
 <section className="map-section" style={{ marginTop: '2rem' }}>
 <h2 className="text-center">Temple Map</h2>
 <img
 src={templeMapImageUrl}
 alt="Dwarka City Map"
 style={mapImageStyle}
 />
 <p className="text-center" style={{ marginTop: 'var(--space-sm)', fontSize: '0.85em', color: 'var(--dark-text)' }}>
 (This map provides an overview of Dwarka city and its key areas.)
 </p>
   </section>
  </div>
 );
};

export default LiveCrowdPage;