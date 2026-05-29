import React, { useEffect, useState } from 'react';
import { GitCompare, Award, Zap, Shield, HelpCircle } from 'lucide-react';
import jugadorService from '../services/jugadorService';
import FutCard from '../components/FutCard';

const Comparador = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Selected Players ID
  const [playerAId, setPlayerAId] = useState('');
  const [playerBId, setPlayerBId] = useState('');

  useEffect(() => {
    loadPlayers();
  }, []);

  const loadPlayers = async () => {
    try {
      setLoading(true);
      const data = await jugadorService.getAll();
      setPlayers(data);
      if (data.length >= 2) {
        setPlayerAId(data[0].id.toString());
        setPlayerBId(data[1].id.toString());
      } else if (data.length === 1) {
        setPlayerAId(data[0].id.toString());
      }
    } catch (error) {
      console.error("Error loading players for comparator", error);
    } finally {
      setLoading(false);
    }
  };

  const playerA = players.find(p => p.id === parseInt(playerAId));
  const playerB = players.find(p => p.id === parseInt(playerBId));

  // Helper to compare stats and determine winner
  const getWinnerClass = (valA, valB, side) => {
    if (valA === valB) return '';
    if (side === 'A') {
      return valA > valB ? 'winner-highlight' : 'loser-highlight';
    } else {
      return valB > valA ? 'winner-highlight' : 'loser-highlight';
    }
  };

  const renderWinnerIndicator = (valA, valB, side) => {
    if (valA === valB) return null;
    if (side === 'A' && valA > valB) return '🔥';
    if (side === 'B' && valB > valA) return '🔥';
    return null;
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
      
      {/* Title */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <GitCompare size={32} style={{ color: 'var(--color-gold)' }} /> COMPARADOR DE JUGADORES
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Compara el rendimiento y atributos físicos/técnicos de dos estrellas del club</p>
      </div>

      {players.length < 2 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
          <span style={{ fontSize: '3.5rem', display: 'block', marginBottom: '12px' }}>📊</span>
          Debes registrar al menos 2 jugadores en el Roster para realizar comparaciones.
        </div>
      ) : (
        <div>
          {/* Pickers Section */}
          <div className="glass-panel" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '40px', background: 'rgba(12,16,36,0.8)' }}>
            <div>
              <label className="form-label" style={{ color: 'var(--color-gold)', fontWeight: 800 }}>⭐ Seleccionar Jugador A</label>
              <select 
                value={playerAId} 
                onChange={(e) => setPlayerAId(e.target.value)} 
                className="form-select"
                style={{ marginTop: '8px' }}
              >
                {players.map(p => (
                  <option key={p.id} value={p.id} disabled={p.id === parseInt(playerBId)}>{p.nombre} ({p.posicion} - OVR {p.media})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label" style={{ color: 'var(--accent-cyan)', fontWeight: 800 }}>⚡ Seleccionar Jugador B</label>
              <select 
                value={playerBId} 
                onChange={(e) => setPlayerBId(e.target.value)} 
                className="form-select"
                style={{ marginTop: '8px' }}
              >
                {players.map(p => (
                  <option key={p.id} value={p.id} disabled={p.id === parseInt(playerAId)}>{p.nombre} ({p.posicion} - OVR {p.media})</option>
                ))}
              </select>
            </div>
          </div>

          {/* Cards & Tabular Comparison Display */}
          <div className="comparator-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px' }}>
            
            {/* Visual Cards Render Side by Side */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', justifyContent: 'center', alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <span style={{ color: 'var(--color-gold)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '16px' }}>Jugador A</span>
                <FutCard player={playerA} size="medium" />
              </div>

              <div style={{ 
                fontSize: '2rem', 
                fontWeight: 800, 
                color: 'var(--text-secondary)',
                opacity: 0.5,
                background: 'rgba(255,255,255,0.05)',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '20px 0'
              }}>VS</div>

              <div style={{ textAlign: 'center' }}>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '16px' }}>Jugador B</span>
                <FutCard player={playerB} size="medium" />
              </div>
            </div>

            {/* Core Stats Comparative Table Sheet */}
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '20px', letterSpacing: '0.5px' }}>
                📋 Hoja de Datos Comparativa
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { label: 'Nombre Completo', valA: playerA?.nombre, valB: playerB?.nombre, type: 'text' },
                  { label: 'Edad', valA: playerA?.edad, valB: playerB?.edad, type: 'number', suffix: ' años', higherBetter: false },
                  { label: 'Posición Principal', valA: playerA?.posicion, valB: playerB?.posicion, type: 'text' },
                  { label: 'Nacionalidad', valA: playerA?.nacionalidad, valB: playerB?.nacionalidad, type: 'text' },
                  { label: 'Club Asociado', valA: playerA?.equipoNombre || 'Agente Libre', valB: playerB?.equipoNombre || 'Agente Libre', type: 'text' },
                  { label: 'Valoración General (OVR)', valA: playerA?.media, valB: playerB?.media, type: 'number', higherBetter: true },
                  { label: 'Ritmo (PAC)', valA: playerA?.carta?.ritmo || 0, valB: playerB?.carta?.ritmo || 0, type: 'number', higherBetter: true },
                  { label: 'Tiro (SHO)', valA: playerA?.carta?.tiro || 0, valB: playerB?.carta?.tiro || 0, type: 'number', higherBetter: true },
                  { label: 'Pase (PAS)', valA: playerA?.carta?.pase || 0, valB: playerB?.carta?.pase || 0, type: 'number', higherBetter: true },
                  { label: 'Defensa (DEF)', valA: playerA?.carta?.defensa || 0, valB: playerB?.carta?.defensa || 0, type: 'number', higherBetter: true },
                  { label: 'Físico (PHY)', valA: playerA?.carta?.fisico || 0, valB: playerB?.carta?.fisico || 0, type: 'number', higherBetter: true },
                ].map((row, idx) => {
                  const isAWin = row.type === 'number' && row.higherBetter && row.valA > row.valB;
                  const isBWin = row.type === 'number' && row.higherBetter && row.valB > row.valA;

                  return (
                    <div key={idx} style={{ 
                      display: 'grid', 
                      gridTemplateColumns: '1.2fr 1fr 1fr', 
                      alignItems: 'center', 
                      padding: '12px 16px', 
                      background: idx % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'rgba(255,255,255,0.03)', 
                      borderRadius: '8px',
                      border: '1px solid var(--border-glass)'
                    }}>
                      {/* Stat Label */}
                      <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{row.label}</span>
                      
                      {/* Player A Value */}
                      <span style={{ 
                        fontWeight: 800, 
                        fontSize: '0.95rem',
                        color: isAWin ? 'var(--accent-neon-green)' : '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}>
                        {row.valA}{row.suffix} {isAWin && '🔥'}
                      </span>

                      {/* Player B Value */}
                      <span style={{ 
                        fontWeight: 800, 
                        fontSize: '0.95rem',
                        color: isBWin ? 'var(--accent-neon-green)' : '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}>
                        {row.valB}{row.suffix} {isBWin && '🔥'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 992px) {
          .comparator-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Comparador;
