import React, { useEffect, useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Sparkles, 
  Check, 
  X,
  CreditCard,
  Sliders
} from 'lucide-react';
import cartaService from '../services/cartaService';
import jugadorService from '../services/jugadorService';
import FutCard from '../components/FutCard';

const Cartas = () => {
  const [cards, setCards] = useState([]);
  const [players, setPlayers] = useState([]);
  const [availablePlayers, setAvailablePlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPlayerId, setSelectedPlayerId] = useState('');
  const [stats, setStats] = useState({
    ritmo: 80,
    tiro: 80,
    pase: 80,
    defensa: 80,
    fisico: 80
  });

  const [alertMsg, setAlertMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [cardsData, playersData] = await Promise.all([
        cartaService.getAll(),
        jugadorService.getAll()
      ]);
      
      setCards(cardsData);
      setPlayers(playersData);

      // Filter players that do NOT have a card yet for card creation
      const uncarded = playersData.filter(p => p.cartaId === null);
      setAvailablePlayers(uncarded);
    } catch (error) {
      showTemporaryAlert('error', 'Error al cargar los datos de las cartas');
    } finally {
      setLoading(false);
    }
  };

  const showTemporaryAlert = (type, text) => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg({ type: '', text: '' }), 5000);
  };

  const handleStatChange = (e) => {
    const { name, value } = e.target;
    setStats(prev => ({
      ...prev,
      [name]: parseInt(value) || 0
    }));
  };

  // Live Rarity Preview Calculation (simulated client-side for live preview visual)
  const calculateLiveRarity = () => {
    const avg = (stats.ritmo + stats.tiro + stats.pase + stats.defensa + stats.fisico) / 5;
    if (avg >= 85) return 'Especial';
    if (avg >= 75) return 'Oro';
    if (avg >= 65) return 'Plata';
    return 'Bronce';
  };

  const handleOpenCreate = () => {
    if (availablePlayers.length === 0) {
      showTemporaryAlert('error', 'Todos los jugadores ya tienen cartas FUT o no hay ningún jugador en el roster. Registra un jugador primero.');
      return;
    }
    setSelectedPlayerId(availablePlayers[0]?.id || '');
    setStats({ ritmo: 80, tiro: 80, pase: 80, defensa: 80, fisico: 80 });
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!selectedPlayerId) {
      showTemporaryAlert('error', 'Debe seleccionar un jugador');
      return;
    }

    try {
      const payload = {
        ritmo: stats.ritmo,
        tiro: stats.tiro,
        pase: stats.pase,
        defensa: stats.defensa,
        fisico: stats.fisico
      };

      await cartaService.create(payload, parseInt(selectedPlayerId));
      showTemporaryAlert('success', '¡Carta FUT creada con éxito! Rareza calculada dinámicamente.');
      setIsFormOpen(false);
      loadData();
    } catch (error) {
      showTemporaryAlert('error', error.response?.data?.message || 'Error al crear la carta');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Está seguro de que desea destruir esta carta FUT? El jugador volverá a quedar sin carta.')) return;

    try {
      await cartaService.delete(id);
      showTemporaryAlert('success', '¡Carta eliminada del club!');
      loadData();
    } catch (error) {
      showTemporaryAlert('error', 'Error al eliminar la carta');
    }
  };

  // Find detailed player info for current form selection to show in the live preview
  const getSelectedPlayerDetails = () => {
    if (!selectedPlayerId) return null;
    return players.find(p => p.id === parseInt(selectedPlayerId));
  };

  const selectedPlayer = getSelectedPlayerDetails();
  const liveRarity = calculateLiveRarity();

  // Create a fake preview card object
  const previewCard = {
    ritmo: stats.ritmo,
    tiro: stats.tiro,
    pase: stats.pase,
    defensa: stats.defensa,
    fisico: stats.fisico,
    rareza: liveRarity
  };

  if (loading && cards.length === 0) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ border: '4px solid rgba(255,255,255,0.1)', borderLeftColor: 'var(--color-gold)', borderRadius: '50%', width: '50px', height: '50px', animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '0 16px 40px 16px' }}>

      {/* Alert Banner */}
      {alertMsg.text && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          background: alertMsg.type === 'success' ? 'rgba(46, 204, 113, 0.95)' : 'rgba(231, 76, 60, 0.95)',
          color: '#fff',
          padding: '16px 24px',
          borderRadius: '8px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          zIndex: 1000,
          fontWeight: 600,
          backdropFilter: 'blur(8px)',
          animation: 'fadeInUp 0.3s ease'
        }}>
          {alertMsg.type === 'success' ? <Check size={18} /> : <X size={18} />}
          <span>{alertMsg.text}</span>
        </div>
      )}

      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Cartas FUT Ultimate
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Crea, visualiza y destruye cartas de jugadores con rarezas calculadas</p>
        </div>
        <button className="btn-primary" onClick={handleOpenCreate} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} /> Generar Carta FUT
        </button>
      </div>

      {/* Interactive Creator Workspace */}
      {isFormOpen && (
        <div className="glass-panel" style={{ marginBottom: '40px', padding: '32px', background: 'rgba(12,16,36,0.95)' }}>
          <button 
            onClick={() => setIsFormOpen(false)} 
            style={{ position: 'absolute', top: '20px', right: '20px', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
          >
            <X size={22} />
          </button>
          
          <div className="workspace-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px' }}>
            
            {/* Live Sliders Form */}
            <div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sliders size={20} /> DISEÑADOR DE CARTAS EN TIEMPO REAL
              </h2>

              <form onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label className="form-label">Seleccionar Jugador</label>
                  <select 
                    value={selectedPlayerId} 
                    onChange={(e) => setSelectedPlayerId(e.target.value)} 
                    className="form-select"
                  >
                    {availablePlayers.map(p => (
                      <option key={p.id} value={p.id}>{p.nombre} (Media: {p.media} - {p.posicion})</option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
                  {[
                    { name: 'ritmo', label: 'Ritmo (PAC)', val: stats.ritmo },
                    { name: 'tiro', label: 'Tiro (SHO)', val: stats.tiro },
                    { name: 'pase', label: 'Pase (PAS)', val: stats.pase },
                    { name: 'defensa', label: 'Defensa (DEF)', val: stats.defensa },
                    { name: 'fisico', label: 'Físico (PHY)', val: stats.fisico }
                  ].map((stat) => (
                    <div key={stat.name} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 40px', alignItems: 'center', gap: '16px' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                        {stat.label}
                      </span>
                      <input 
                        type="range" 
                        name={stat.name} 
                        min="1" 
                        max="99" 
                        value={stat.val} 
                        onChange={handleStatChange} 
                        style={{ cursor: 'pointer', height: '8px' }}
                      />
                      <span style={{ fontWeight: 800, color: 'var(--color-gold)', textAlign: 'right' }}>{stat.val}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-start', marginTop: '32px' }}>
                  <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Plus size={16} /> Añadir al Club
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => setIsFormOpen(false)}>
                    Descartar
                  </button>
                </div>
              </form>
            </div>

            {/* Real-time Card Screen Preview */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-glass)', borderRadius: '16px', padding: '24px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>
                Vista Previa del Escudo
              </span>
              <FutCard player={selectedPlayer} card={previewCard} size="medium" />
              <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Rareza Estimada: </span>
                <strong style={{ 
                  textTransform: 'uppercase', 
                  color: liveRarity === 'Especial' ? 'var(--color-special-g1)' : 
                         liveRarity === 'Oro' ? 'var(--color-gold)' : 
                         liveRarity === 'Plata' ? '#a0aec0' : '#d35400'
                }}>
                  {liveRarity}
                </strong>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Cards Roster / Grid */}
      <h2 style={{ fontSize: '1.3rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '24px' }}>
        🗂️ Galería de Cartas del Club
      </h2>

      {cards.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '12px' }}>📭</span>
          No hay ninguna carta FUT en el inventario. ¡Pulsa "Generar Carta FUT" para crear una!
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '32px' }}>
          {cards.map((card) => {
            // Find player associated
            const p = players.find(player => player.id === card.jugadorId);

            return (
              <div key={card.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }} className="animate-fade-in">
                <FutCard player={p} card={card} size="medium" />
                <button 
                  onClick={() => handleDelete(card.id)}
                  className="btn-secondary"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 16px',
                    fontSize: '0.85rem',
                    color: 'var(--accent-red)',
                    borderColor: 'rgba(255, 51, 102, 0.2)',
                    background: 'rgba(255, 51, 102, 0.03)'
                  }}
                >
                  <Trash2 size={14} /> Destruir Carta
                </button>
              </div>
            );
          })}
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .workspace-grid {
            grid-template-columns: 1.2fr 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Cartas;
