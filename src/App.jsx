
import React from 'react';
import './styles/global.css';
import './styles/components/NavigationBar.css';
import './styles/components/SpacecraftCard.css';
import './styles/components/PlanetCard.css';
import './styles/components/Loading.css';
import './styles/components/Error.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import SpacecraftsPage from './pages/SpacecraftsPage.jsx';
import SpacecraftPage from './pages/SpacecraftPage.jsx';
import SpacecraftConstructionPage from './pages/SpacecraftConstructionPage.jsx';
import PlanetsPage from './pages/PlanetsPage.jsx';
import NavigationBar from './components/NavigationBar.jsx';
import { SpaceTravelProvider } from './context/SpaceTravelContext';

function App() {
  return (
    <SpaceTravelProvider>
      <Router>
        <NavigationBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/spacecrafts" element={<SpacecraftsPage />} />
          <Route path="/spacecrafts/new" element={<SpacecraftConstructionPage />} />
          <Route path="/spacecrafts/:id" element={<SpacecraftPage />} />
          <Route path="/planets" element={<PlanetsPage />} />
          {/* Redirect all unmatched routes to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </SpaceTravelProvider>
  );
}

export default App;
