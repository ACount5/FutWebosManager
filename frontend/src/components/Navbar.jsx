import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  ShieldAlert, 
  CreditCard, 
  GitCompare, 
  Award, 
  Activity 
} from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { path: '/jugadores', label: 'Jugadores', icon: <Users size={18} /> },
    { path: '/equipos', label: 'Equipos', icon: <ShieldAlert size={18} /> },
    { path: '/cartas', label: 'Cartas FUT', icon: <CreditCard size={18} /> },
    { path: '/comparador', label: 'Comparador', icon: <GitCompare size={18} /> },
    { path: '/mejor-once', label: 'Mejor Once', icon: <Award size={18} /> },
    { path: '/test-results', label: 'Tests Engine', icon: <Activity size={18} /> }
  ];

  return (
    <nav className="glass-panel" style={{
      borderRadius: '0 0 16px 16px',
      padding: '12px 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      marginBottom: '32px',
      borderTop: 'none',
    }}>
      <Link to="/" style={{
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #ffd700, #b8860b)',
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 800,
          color: '#000',
          fontSize: '1.1rem',
          boxShadow: '0 0 15px rgba(241, 196, 15, 0.4)'
        }}>F</div>
        <span style={{
          fontWeight: 800,
          fontSize: '1.4rem',
          letterSpacing: '1px',
          background: 'linear-gradient(to right, #ffffff, #ffe066)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>FUT MANAGER</span>
      </Link>

      <div style={{
        display: 'flex',
        gap: '8px',
        alignItems: 'center'
      }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path} 
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                color: isActive ? '#000' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.9rem',
                background: isActive ? 'linear-gradient(135deg, var(--color-gold-g1), var(--color-gold-g2))' : 'transparent',
                boxShadow: isActive ? '0 4px 12px rgba(241, 196, 15, 0.25)' : 'none',
                transition: 'all 0.2s ease',
              }}
              className={!isActive ? 'nav-item-hover' : ''}
            >
              {item.icon}
              <span className="nav-label">{item.label}</span>
            </Link>
          );
        })}
      </div>

      <style>{`
        .nav-item-hover:hover {
          color: #fff !important;
          background: rgba(255, 255, 255, 0.05);
        }
        @media (max-width: 992px) {
          .nav-label {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
