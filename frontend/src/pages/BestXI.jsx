import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, ShieldAlert, Sparkles, UserPlus } from 'lucide-react';
import jugadorService from '../services/jugadorService';
import FutCard from '../components/FutCard';

const BestXI = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlayerForModal, setSelectedPlayerForModal] = useState(null);

  useEffect(() => {
    loadPlayers();
  }, []);

  const loadPlayers = async () => {
    try {
      setLoading(true);
      const data = await jugadorService.getAll();
      setPlayers(data);
    } catch (error) {
      console.error("Error loading players for Best XI", error);
    } finally {
      setLoading(false);
    }
  };

  // Helper to get the best player for a position
  const getBestForPosition = (posCode, excludeIds = []) => {
    return players
      .filter(p => p.posicion === posCode && !excludeIds.includes(p.id))
      .sort((a, b) => b.media - a.media)[0] || null;
  };

  // Build the Best XI team under 4-3-3 formation
  const buildBestXI = () => {
    const team = {};

    // 1. Portero (POR)
    team.por = getBestForPosition('POR');

    // 2. Defensas: DFI, DFC x2, DFD
    team.dfi = getBestForPosition('DFI');
    
    const dfc1 = getBestForPosition('DFC');
    team.dfc1 = dfc1;
    const dfc2 = getBestForPosition('DFC', dfc1 ? [dfc1.id] : []);
    team.dfc2 = dfc2;

    team.dfd = getBestForPosition('DFD');

    // 3. Mediocampistas: MC x2, MCO
    const mc1 = getBestForPosition('MC');
    team.mc1 = mc1;
    const mc2 = getBestForPosition('MC', mc1 ? [mc1.id] : []);
    team.mc2 = mc2;

    team.mco = getBestForPosition('MCO');

    // 4. Delanteros: EI, ED, DEL
    team.ei = getBestForPosition('EI');
    team.del = getBestForPosition('DEL');
    team.ed = getBestForPosition('ED');

    return team;
  };

  const squad = buildBestXI();

  const totalOvr = Object.values(squad).reduce((sum, p) => p ? sum + p.media : sum, 0);
  const activeCount = Object.values(squad).filter(p => p !== null).length;
  const avgOvr = activeCount > 0 ? Math.round(totalOvr / activeCount) : 0;

  const renderPitchSlot = (player, label, top, left) => {
    return (
      <div 
        style={{
          position: 'absolute',
          top: top,
          left: left,
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          cursor: player ? 'pointer' : 'default',
          zIndex: 10
        }}
        onClick={() => player && setSelectedPlayerForModal(player)}
      >
        {player ? (
          <>
            {/* Player Roster Badge */}
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--color-gold-g1), var(--color-gold-g2))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              color: '#000',
              fontSize: '1.1rem',
              boxShadow: '0 4px 15px rgba(241, 196, 15, 0.4)',
              border: '2px solid #fff',
              transition: 'all 0.2s ease',
            }} className="pitch-player-node">
              {player.media}
            </div>
            
            {/* Name Plate */}
            <div style={{
              background: 'rgba(0,0,0,0.85)',
              padding: '2px 8px',
              borderRadius: '4px',
              border: '1px solid var(--border-glass)',
              color: '#fff',
              fontWeight: 700,
              fontSize: '0.75rem',
              marginTop: '4px',
              whiteSpace: 'nowrap',
              maxWidth: '90px',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>
              {player.nombre.split(' ').pop()}
            </div>
            <span style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--color-gold)', textTransform: 'uppercase' }}>
              {label}
            </span>
          </>
        ) : (
          <Link to="/jugadores" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              background: 'rgba(0, 0, 0, 0.4)',
              border: '2px dashed rgba(255,255,255,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255,255,255,0.5)',
              transition: 'all 0.2s ease'
            }} className="pitch-empty-node">
              <UserPlus size={16} />
            </div>
            <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', marginTop: '4px' }}>
              + {label}
            </span>
          </Link>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ border: '4px solid rgba(255,255,255,0.1)', borderLeftColor: 'var(--color-gold)', borderRadius: '50%', width: '50px', height: '50px', animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '0 16px 40px 16px' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            🏆 Once Ideal del Club
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>El sistema selecciona a las mejores estrellas según valoración OVR para cada rol</p>
        </div>

        {activeCount > 0 && (
          <div className="glass-panel" style={{ padding: '12px 24px', display: 'flex', gap: '20px', background: 'rgba(241, 196, 15, 0.05)', border: '1px solid rgba(241, 196, 15, 0.15)' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Puntuación OVR Promedio</span>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-gold)' }}>{avgOvr}</div>
            </div>
            <div style={{ borderLeft: '1px solid var(--border-glass)', paddingLeft: '20px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Alineación Ideal</span>
              <div style={{ fontSize: '1.6rem', fontWeight: 800 }}>4 - 3 - 3</div>
            </div>
          </div>
        )}
      </div>

      <div className="pitch-workspace-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px', alignItems: 'start' }}>
        
        {/* Soccer Pitch field container */}
        <div className="pitch-container">
          <div className="pitch-line-center" />
          <div className="pitch-circle-center" />
          <div className="pitch-penalty-area-top" />
          <div className="pitch-penalty-area-bottom" />

          {/* Render 11 Positions under 4-3-3 */}
          {/* GK */}
          {renderPitchSlot(squad.por, 'POR', '90%', '50%')}

          {/* DEFs */}
          {renderPitchSlot(squad.dfi, 'DFI', '72%', '18%')}
          {renderPitchSlot(squad.dfc1, 'DFC', '76%', '39%')}
          {renderPitchSlot(squad.dfc2, 'DFC', '76%', '61%')}
          {renderPitchSlot(squad.dfd, 'DFD', '72%', '82%')}

          {/* MIDs */}
          {renderPitchSlot(squad.mc1, 'MC', '48%', '30%')}
          {renderPitchSlot(squad.mco, 'MCO', '38%', '50%')}
          {renderPitchSlot(squad.mc2, 'MC', '48%', '70%')}

          {/* ATTs */}
          {renderPitchSlot(squad.ei, 'EI', '18%', '20%')}
          {renderPitchSlot(squad.del, 'DEL', '14%', '50%')}
          {renderPitchSlot(squad.ed, 'ED', '18%', '80%')}
        </div>

        {/* Modal Player Card Viewer / Details */}
        <div className="glass-panel" style={{ minHeight: '380px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
          {selectedPlayerForModal ? (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '16px', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-gold)', textTransform: 'uppercase' }}>Ficha Seleccionada</span>
                <button 
                  onClick={() => setSelectedPlayerForModal(null)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: 700 }}
                >
                  Cerrar
                </button>
              </div>
              
              <FutCard player={selectedPlayerForModal} size="medium" />

              <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{selectedPlayerForModal.nombre}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
                  {selectedPlayerForModal.posicion} | {selectedPlayerForModal.edad} años | {selectedPlayerForModal.nacionalidad}
                </p>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px' }}>
              <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '12px' }}>🏟️</span>
              <p style={{ fontWeight: 700, color: '#fff', marginBottom: '8px' }}>Pizarra Táctica</p>
              <p style={{ fontSize: '0.85rem', maxWidth: '300px', margin: '0 auto', lineHeight: 1.5 }}>
                Haz clic sobre cualquier nodo de jugador activo en el terreno de juego para cargar y desplegar su carta FUT en alta definición aquí.
              </p>
            </div>
          )}
        </div>

      </div>

      <style>{`
        .pitch-player-node:hover {
          transform: scale(1.15);
          box-shadow: 0 0 25px rgba(241, 196, 15, 0.7);
        }
        .pitch-empty-node:hover {
          border-color: var(--color-gold) !important;
          color: #fff !important;
          background: rgba(241, 196, 15, 0.05) !important;
          transform: scale(1.1);
        }
        @media (min-width: 992px) {
          .pitch-workspace-grid {
            grid-template-columns: 1.4fr 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default BestXI;
