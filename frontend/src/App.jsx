import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Jugadores from './pages/Jugadores';
import Equipos from './pages/Equipos';
import Cartas from './pages/Cartas';
import Comparador from './pages/Comparador';
import BestXI from './pages/BestXI';
import TestResults from './pages/TestResults';

function App() {
  return (
    <Router>
      <div style={{ 
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        maxWidth: '1280px',
        margin: '0 auto',
        width: '100%'
      }}>
        {/* Navigation Bar Header */}
        <Navbar />

        {/* Dynamic Page Views */}
        <main style={{ flex: 1, position: 'relative' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jugadores" element={<Jugadores />} />
            <Route path="/equipos" element={<Equipos />} />
            <Route path="/cartas" element={<Cartas />} />
            <Route path="/comparador" element={<Comparador />} />
            <Route path="/mejor-once" element={<BestXI />} />
            <Route path="/test-results" element={<TestResults />} />
          </Routes>
        </main>

        {/* Premium footer */}
        <footer style={{
          textAlign: 'center',
          padding: '24px 0',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)',
          borderTop: '1px solid var(--border-glass)',
          marginTop: '40px',
          letterSpacing: '0.5px'
        }}>
          ⚽ FUT MANAGER CLUB MANAGER © {new Date().getFullYear()} — HECHO CON PASIÓN POR EL FÚTBOL
        </footer>
      </div>
    </Router>
  );
}

export default App;
