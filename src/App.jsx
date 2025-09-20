import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/shared/Header.jsx';
import Footer from './components/shared/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import LiveCrowdPage from './pages/LiveCrowdPage.jsx';
import TicketsPage from './pages/TicketsPage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ParkingPage from './pages/ParkingPage.jsx';
import HelpPage from './pages/HelpPage.jsx';

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/live-crowd" element={<LiveCrowdPage />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/parking" element={<ParkingPage />} />
          <Route path="/help" element={<HelpPage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;