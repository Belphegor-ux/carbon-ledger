import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GlobalProvider } from './context/GlobalState';
import Navigation from './components/Navigation/Navigation';
import Landing from './components/Landing/Landing';
import Dashboard from './components/Dashboard/Dashboard';
import Wallet from './components/Wallet/Wallet';
import Marketplace from './components/Marketplace/Marketplace';
import Registration from './components/Registration/Registration';
import './index.css';

function App() {
  return (
    <GlobalProvider>
      <Router>
        <div className="app-container">
          <Navigation />
          <main style={{ padding: '2rem 0' }}>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/register" element={<Registration />} />
            </Routes>
          </main>
        </div>
      </Router>
    </GlobalProvider>
  );
}

export default App;
