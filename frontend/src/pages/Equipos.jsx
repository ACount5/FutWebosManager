import React, { useEffect, useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  X,
  Check,
  Shield,
  MapPin,
  Trophy,
  Users,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import equipoService from '../services/equipoService';

const Equipos = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    liga: '',
    pais: ''
  });

  // Roster collapse state
  const [expandedTeamId, setExpandedTeamId] = useState(null);

  const [formErrors, setFormErrors] = useState({});
  const [alertMsg, setAlertMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    loadTeams();
  }, []);

  const loadTeams = async () => {
    try {
      setLoading(true);
      const data = await equipoService.getAll();
      setTeams(data);
    } catch (error) {
      showTemporaryAlert('error', 'Error al cargar los equipos');
    } finally {
      setLoading(false);
    }
  };

  const showTemporaryAlert = (type, text) => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg({ type: '', text: '' }), 5000);
  };

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({ nombre: '', liga: '', pais: '' });
    setFormErrors({});
    setIsFormOpen(true);
  };

  const handleOpenEdit = (team) => {
    setEditingId(team.id);
    setFormData({
      nombre: team.nombre,
      liga: team.liga,
      pais: team.pais
    });
    setFormErrors({});
    setIsFormOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.nombre.trim()) errors.nombre = 'El nombre del equipo es obligatorio';
    if (!formData.liga.trim()) errors.liga = 'La liga es obligatoria';
    if (!formData.pais.trim()) errors.pais = 'El país es obligatorio';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const payload = {
        nombre: formData.nombre.trim(),
        liga: formData.liga.trim(),
        pais: formData.pais.trim()
      };

      if (editingId) {
        await equipoService.update(editingId, payload);
        showTemporaryAlert('success', '¡Equipo actualizado correctamente!');
      } else {
        await equipoService.create(payload);
        showTemporaryAlert('success', '¡Equipo creado correctamente!');
      }
      setIsFormOpen(false);
      loadTeams();
    } catch (error) {
      const serverMsg = error.response?.data?.message || 'Error al guardar el equipo';
      showTemporaryAlert('error', serverMsg);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Está seguro de que desea eliminar este equipo? Los jugadores asociados quedarán libres de equipo.')) return;

    try {
      await equipoService.delete(id);
      showTemporaryAlert('success', '¡Equipo eliminado correctamente!');
      loadTeams();
    } catch (error) {
      showTemporaryAlert('error', 'Error al eliminar el equipo');
    }
  };

  const toggleRoster = (id) => {
    setExpandedTeamId(prev => prev === id ? null : id);
  };

  if (loading && teams.length === 0) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ border: '4px solid rgba(255,255,255,0.1)', borderLeftColor: 'var(--color-gold)', borderRadius: '50%', width: '50px', height: '50px', animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '0 16px 40px 16px' }}>

      {/* Alert Notification */}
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

      {/* Title Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Clubes & Equipos
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Administra las ligas y plantillas de los clubes de fútbol</p>
        </div>
        <button className="btn-primary" onClick={handleOpenCreate} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={18} /> Crear Equipo
        </button>
      </div>

      {/* CRUD Form Drawer */}
      {isFormOpen && (
        <div className="glass-panel" style={{ marginBottom: '32px', position: 'relative', background: 'rgba(12,16,36,0.9)' }}>
          <button 
            onClick={() => setIsFormOpen(false)} 
            style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '20px', color: 'var(--color-gold)' }}>
            {editingId ? '✍️ Editar Club' : '🛡️ Crear Nuevo Club'}
          </h2>

          <form onSubmit={handleFormSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label">Nombre del Club</label>
                <input 
                  type="text" 
                  name="nombre" 
                  value={formData.nombre} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  placeholder="Ej. Real Madrid CF" 
                />
                {formErrors.nombre && <span style={{ color: 'var(--accent-red)', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{formErrors.nombre}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Liga</label>
                <input 
                  type="text" 
                  name="liga" 
                  value={formData.liga} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  placeholder="Ej. La Liga" 
                />
                {formErrors.liga && <span style={{ color: 'var(--accent-red)', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{formErrors.liga}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">País de origen</label>
                <input 
                  type="text" 
                  name="pais" 
                  value={formData.pais} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  placeholder="Ej. España" 
                />
                {formErrors.pais && <span style={{ color: 'var(--accent-red)', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{formErrors.pais}</span>}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
              <button type="button" className="btn-secondary" onClick={() => setIsFormOpen(false)}>
                Cancelar
              </button>
              <button type="submit" className="btn-primary">
                {editingId ? 'Guardar Cambios' : 'Registrar Club'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid of Team Cards */}
      {teams.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '12px' }}>🛡️</span>
          No hay ningún club registrado. ¡Haz clic en "Crear Equipo" para añadir el primero!
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {teams.map((team) => {
            const isExpanded = expandedTeamId === team.id;
            const headcount = team.jugadores ? team.jugadores.length : 0;

            return (
              <div 
                key={team.id} 
                className="glass-panel animate-fade-in" 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '16px',
                  padding: '24px',
                  position: 'relative'
                }}
              >
                {/* Header Section */}
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(241, 196, 15, 0.08)',
                    border: '1px solid rgba(241, 196, 15, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-gold)'
                  }}>
                    <Shield size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0 }}>{team.nombre}</h3>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block' }}>ID: {team.id}</span>
                  </div>
                </div>

                {/* Team Info Rows */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <Trophy size={16} style={{ color: 'var(--color-gold)' }} />
                    <span>Liga: <strong style={{ color: '#fff' }}>{team.liga}</strong></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <MapPin size={16} style={{ color: 'var(--accent-red)' }} />
                    <span>País: <strong style={{ color: '#fff' }}>{team.pais}</strong></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <Users size={16} style={{ color: 'var(--accent-cyan)' }} />
                    <span>Roster: <strong style={{ color: '#fff' }}>{headcount} {headcount === 1 ? 'jugador' : 'jugadores'}</strong></span>
                  </div>
                </div>

                {/* Expansion of players list in that team */}
                {headcount > 0 && (
                  <div style={{ marginTop: '4px' }}>
                    <button 
                      onClick={() => toggleRoster(team.id)}
                      style={{ 
                        background: 'transparent', 
                        border: 'none', 
                        color: 'var(--color-gold)', 
                        fontWeight: 600, 
                        fontSize: '0.85rem', 
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: 0
                      }}
                    >
                      {isExpanded ? 'Ocultar Roster' : 'Desplegar Roster'} 
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>

                    {isExpanded && (
                      <div className="animate-fade-in" style={{ 
                        marginTop: '12px', 
                        maxHeight: '150px', 
                        overflowY: 'auto', 
                        background: 'rgba(0,0,0,0.15)', 
                        padding: '10px 14px', 
                        borderRadius: '8px',
                        border: '1px solid var(--border-glass)'
                      }}>
                        {team.jugadores.map((player) => (
                          <div 
                            key={player.id} 
                            style={{ 
                              display: 'flex', 
                              justifyContent: 'space-between', 
                              padding: '6px 0', 
                              borderBottom: '1px solid rgba(255,255,255,0.03)',
                              fontSize: '0.85rem'
                            }}
                          >
                            <span style={{ fontWeight: 600 }}>{player.nombre}</span>
                            <span style={{ color: 'var(--color-gold)', fontWeight: 700 }}>POS: {player.posicion} (OVR: {player.media})</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Action Buttons Footer */}
                <div style={{ 
                  display: 'flex', 
                  gap: '8px', 
                  marginTop: 'auto', 
                  paddingTop: '16px',
                  borderTop: '1px solid var(--border-glass)' 
                }}>
                  <button 
                    onClick={() => handleOpenEdit(team)}
                    className="btn-secondary"
                    style={{ 
                      flex: 1, 
                      padding: '8px 12px', 
                      fontSize: '0.85rem', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      gap: '6px',
                      color: 'var(--accent-cyan)' 
                    }}
                  >
                    <Edit3 size={14} /> Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(team.id)}
                    className="btn-secondary"
                    style={{ 
                      flex: 1, 
                      padding: '8px 12px', 
                      fontSize: '0.85rem', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      gap: '6px',
                      color: 'var(--accent-red)' 
                    }}
                  >
                    <Trash2 size={14} /> Eliminar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Equipos;
