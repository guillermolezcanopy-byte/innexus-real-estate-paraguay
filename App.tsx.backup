import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ClubInversores from './pages/ClubInversores';
import ErrorBoundary from './components/ErrorBoundary';
import { LanguageProvider } from './context/LanguageContext';

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/club-inversores" element={<ClubInversores />} />
          </Routes>
        </Router>
      </LanguageProvider>
    </ErrorBoundary>
  );
};

export default App;
