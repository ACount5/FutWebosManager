import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  ShieldAlert, 
  CreditCard, 
  TrendingUp,
  Award,
  Zap,
  ArrowRight
} from 'lucide-react';
import jugadorService from '../services/jugadorService';
import equipoService from '../services/equipoService';
import cartaService from '../services/cartaService';
import FutCard from '../components/FutCard';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalJugadores: 0,
    totalEquipos: 0,
    totalCartas: 0,
    maxMedia: 0,
    avgRitmo: 0,
    avgTiro: 0,
    avgPase: 0,
    avgDef: 0,
    avgFis: 0
  });

  const [topCards, setTopCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [players, teams, cards] = await Promise.all([
          jugadorService.getAll(),
          equipoService.getAll(),
          cartaService.getAll()
        ]);

        const totalJugadores = players.length;
        const totalEquipos = teams.length;
        const totalCartas = cards.length;

        const maxMedia = players.reduce((max, p) => p.media > max ? p.media : max, 0);

        // Average stats from cards
        let avgRitmo = 0, avgTiro = 0, avgPase = 0, avgDef = 0, avgFis = 0;
        if (totalCartas > 0) {
          avgRitmo = Math.round(cards.reduce((sum, c) => sum + c.ritmo, 0) / totalCartas);
          avgTiro = Math.round(cards.reduce((sum, c) => sum + c.tiro, 0) / totalCartas);
          avgPase = Math.round(cards.reduce((sum, c) => sum + c.pase, 0) / totalCartas);
          avgDef = Math.round(cards.reduce((sum, c) => sum + c.defensa, 0) / totalCartas);
          avgFis = Math.round(cards.reduce((sum, c) => sum + c.fisico, 0) / totalCartas);
        }

        setStats({
          totalJugadores,
          totalEquipos,
          totalCartas,
          maxMedia,
          avgRitmo,
          avgTiro,
          avgPase,
          avgDef,
          avgFis
        });

        // Get top 4 rated players
        const sortedPlayers = [...players]
          .filter(p => p.cartaId !== null)
          .sort((a, b) => b.media - a.media)
          .slice(0, 4);
        
        setTopCards(sortedPlayers);
      } catch (error) {
        console.error("Error loading dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{
          border: '4px solid rgba(255, 255, 255, 0.1)',
          borderLeftColor: 'var(--color-gold)',
          borderRadius: '50%',
          width: '50px',
          height: '50px',
          animation: 'spin 1s linear infinite'
        }} />
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '0 16px 40px 16px' }}>
      {/* Welcome Hero Banner */}
      <div className="glass-panel" style={{
        background: 'linear-gradient(135deg, rgba(12, 16, 36, 0.9) 0%, rgba(20, 26, 56, 0.7) 100%)',
        padding: '40px',
        marginBottom: '32px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Glow behind banner */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(241, 196, 15, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: '600px' }}>
          <span style={{
            color: 'var(--color-gold)',
            fontSize: '0.85rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '2px',
            display: 'block',
            marginBottom: '8px'
          }}>FUT Club Hub</span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '12px', lineHeight: 1.2 }}>
            GESTIONA TU EQUIPO FUT AL MÁXIMO NIVEL
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '24px' }}>
            Bienvenido al panel central de administración. Diseña tácticas, crea cartas personalizadas, compara estadísticas de rendimiento de tus jugadores y calibra la plantilla perfecta.
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <Link to="/jugadores" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              Roster Jugadores <ArrowRight size={16} />
            </Link>
            <Link to="/cartas" className="btn-secondary" style={{ textDecoration: 'none' }}>
              Galería de Cartas
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Counter Row */}
      <div className="dashboard-grid">
        <div className="glass-panel stat-card">
          <div className="stat-icon"><Users size={24} /></div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Total Jugadores</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{stats.totalJugadores}</div>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ color: 'var(--accent-cyan)' }}><ShieldAlert size={24} /></div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Total Equipos</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{stats.totalEquipos}</div>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ color: 'var(--color-special-g1)' }}><CreditCard size={24} /></div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Cartas Creadas</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{stats.totalCartas}</div>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ color: 'var(--accent-neon-green)' }}><Award size={24} /></div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Mejor Media</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{stats.maxMedia > 0 ? stats.maxMedia : '--'}</div>
          </div>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '32px',
        alignItems: 'start'
      }} className="main-dashboard-content">
        {/* Top Cards Carousel */}
        <div className="glass-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              ⚡ Top Estrellas del Club
            </h2>
            <Link to="/mejor-once" style={{ color: 'var(--color-gold)', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              Ver Once Ideal <ArrowRight size={14} />
            </Link>
          </div>

          {topCards.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
              <span style={{ fontSize: '2rem', display: 'block', marginBottom: '8px' }}>📭</span>
              No hay cartas FUT creadas todavía. ¡Ve a la pestaña de Cartas para generar la primera!
            </div>
          ) : (
            <div style={{
              display: 'flex',
              gap: '24px',
              overflowX: 'auto',
              padding: '10px 0 20px 0',
              scrollSnapType: 'x mandatory'
            }}>
              {topCards.map((player) => (
                <div key={player.id} style={{ scrollSnapAlign: 'start', flexShrink: 0 }}>
                  <FutCard player={player} size="medium" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Squad Performance Averages */}
        {stats.totalCartas > 0 && (
          <div className="glass-panel">
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '24px' }}>
              📊 Estadísticas Promedio de la Plantilla
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              {[
                { label: 'Ritmo (PAC)', val: stats.avgRitmo, color: 'var(--color-gold)' },
                { label: 'Tiro (SHO)', val: stats.avgTiro, color: 'var(--color-special-g1)' },
                { label: 'Pase (PAS)', val: stats.avgPase, color: 'var(--accent-cyan)' },
                { label: 'Defensa (DEF)', val: stats.avgDef, color: 'var(--accent-neon-green)' },
                { label: 'Físico (PHY)', val: stats.avgFis, color: '#f39c12' }
              ].map((item) => (
                <div key={item.label} style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{item.label}</span>
                    <span>{item.val}</span>
                  </div>
                  <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${item.val}%`, background: item.color, borderRadius: '3px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 992px) {
          .main-dashboard-content {
            grid-template-columns: 2fr 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
