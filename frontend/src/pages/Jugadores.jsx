import React, { useEffect, useState } from 'react';
import { 
  Plus, 
  Search, 
  SlidersHorizontal, 
  Trash2, 
  Edit3, 
  X,
  Check,
  UserPlus
} from 'lucide-react';
import jugadorService from '../services/jugadorService';
import equipoService from '../services/equipoService';
import FutCard from '../components/FutCard';

const Jugadores = () => {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [filterMedia, setFilterMedia] = useState(1);
  const [filterTeam, setFilterTeam] = useState('');
  const [filterPos, setFilterPos] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    edad: '',
    posicion: 'DEL',
    media: 80,
    nacionalidad: '',
    equipoId: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [alertMsg, setAlertMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [playersData, teamsData] = await Promise.all([
        jugadorService.getAll(),
        equipoService.getAll()
      ]);
      setPlayers(playersData);
      setTeams(teamsData);
    } catch (error) {
      showTemporaryAlert('error', 'Error al cargar los datos de los jugadores');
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
    setFormData({
      nombre: '',
      edad: '',
      posicion: 'DEL',
      media: 80,
      nacionalidad: '',
      equipoId: ''
    });
    setFormErrors({});
    setIsFormOpen(true);
  };

  const handleOpenEdit = (player) => {
    setEditingId(player.id);
    setFormData({
      nombre: player.nombre,
      edad: player.edad,
      posicion: player.posicion,
      media: player.media,
      nacionalidad: player.nacionalidad,
      equipoId: player.equipoId || ''
    });
    setFormErrors({});
    setIsFormOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'edad' || name === 'media' ? parseInt(value) || '' : value
    }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.nombre.trim()) errors.nombre = 'El nombre es obligatorio';
    if (!formData.edad || formData.edad <= 0) errors.edad = 'La edad debe ser mayor que 0';
    if (!formData.media || formData.media < 1 || formData.media > 99) errors.media = 'La media debe estar entre 1 y 99';
    if (!formData.nacionalidad.trim()) errors.nacionalidad = 'La nacionalidad es obligatoria';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const payload = {
        nombre: formData.nombre,
        edad: formData.edad,
        posicion: formData.posicion,
        media: formData.media,
        nacionalidad: formData.nacionalidad,
        equipoId: formData.equipoId ? parseInt(formData.equipoId) : null
      };

      if (editingId) {
        await jugadorService.update(editingId, payload);
        showTemporaryAlert('success', '¡Jugador actualizado correctamente!');
      } else {
        await jugadorService.create(payload);
        showTemporaryAlert('success', '¡Jugador creado correctamente!');
      }
      setIsFormOpen(false);
      loadData();
    } catch (error) {
      const serverMsg = error.response?.data?.message || 'Error al guardar el jugador';
      showTemporaryAlert('error', serverMsg);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Está seguro de que desea eliminar este jugador? Se eliminará su carta FUT asociada.')) return;

    try {
      await jugadorService.delete(id);
      showTemporaryAlert('success', '¡Jugador eliminado correctamente!');
      loadData();
    } catch (error) {
      showTemporaryAlert('error', 'Error al eliminar el jugador');
    }
  };

  // Filter players
  const filteredPlayers = players.filter(player => {
    const matchesSearch = player.nombre.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          player.nacionalidad.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTeam = filterTeam === '' || player.equipoId === parseInt(filterTeam);
    const matchesPos = filterPos === '' || player.posicion === filterPos;
    const matchesMedia = player.media >= filterMedia;

    return matchesSearch && matchesTeam && matchesPos && matchesMedia;
  });

  if (loading && players.length === 0) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ border: '4px solid rgba(255,255,255,0.1)', borderLeftColor: 'var(--color-gold)', borderRadius: '50%', width: '50px', height: '50px', animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '0 16px 40px 16px' }}>
      
      {/* Alert Messaging */}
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

      {/* Roster Title and CTA */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Roster de Jugadores
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Gestiona y visualiza la plantilla del club</p>
        </div>
        <button className="btn-primary" onClick={handleOpenCreate} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <UserPlus size={18} /> Crear Jugador
        </button>
      </div>

      {/* Collapsible Form for CRUD */}
      {isFormOpen && (
        <div className="glass-panel" style={{ marginBottom: '32px', position: 'relative', background: 'rgba(12,16,36,0.9)' }}>
          <button 
            onClick={() => setIsFormOpen(false)} 
            style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '20px', color: 'var(--color-gold)' }}>
            {editingId ? '✍️ Editar Ficha de Jugador' : '➕ Crear Nuevo Jugador'}
          </h2>

          <form onSubmit={handleFormSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label">Nombre del Jugador</label>
                <input 
                  type="text" 
                  name="nombre" 
                  value={formData.nombre} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  placeholder="Ej. Lionel Messi" 
                />
                {formErrors.nombre && <span style={{ color: 'var(--accent-red)', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{formErrors.nombre}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Edad</label>
                <input 
                  type="number" 
                  name="edad" 
                  value={formData.edad} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  placeholder="Ej. 24" 
                />
                {formErrors.edad && <span style={{ color: 'var(--accent-red)', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{formErrors.edad}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Posición</label>
                <select name="posicion" value={formData.posicion} onChange={handleInputChange} className="form-select">
                  <option value="POR">Portero (POR)</option>
                  <option value="DFI">Defensa Izquierdo (DFI)</option>
                  <option value="DFC">Defensa Central (DFC)</option>
                  <option value="DFD">Defensa Derecho (DFD)</option>
                  <option value="MC">Mediocentro (MC)</option>
                  <option value="MCO">Mediocentro Ofensivo (MCO)</option>
                  <option value="EI">Extremo Izquierdo (EI)</option>
                  <option value="ED">Extremo Derecho (ED)</option>
                  <option value="DEL">Delantero Centro (DEL)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Valoración Media ({formData.media})</label>
                <input 
                  type="range" 
                  name="media" 
                  min="1" 
                  max="99" 
                  value={formData.media} 
                  onChange={handleInputChange} 
                  className="form-input"
                  style={{ padding: '0', height: '38px', cursor: 'pointer' }}
                />
                {formErrors.media && <span style={{ color: 'var(--accent-red)', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{formErrors.media}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Nacionalidad</label>
                <input 
                  type="text" 
                  name="nacionalidad" 
                  value={formData.nacionalidad} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  placeholder="Ej. Argentina" 
                />
                {formErrors.nacionalidad && <span style={{ color: 'var(--accent-red)', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{formErrors.nacionalidad}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Asociar Equipo</label>
                <select name="equipoId" value={formData.equipoId} onChange={handleInputChange} className="form-select">
                  <option value="">Agente Libre (Ninguno)</option>
                  {teams.map(t => (
                    <option key={t.id} value={t.id}>{t.nombre} ({t.liga})</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
              <button type="button" className="btn-secondary" onClick={() => setIsFormOpen(false)}>
                Cancelar
              </button>
              <button type="submit" className="btn-primary">
                {editingId ? 'Guardar Cambios' : 'Confirmar Registro'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Advanced Filters */}
      <div className="glass-panel" style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--color-gold)' }}>
          <SlidersHorizontal size={18} />
          <span style={{ fontWeight: 800, textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '0.5px' }}>Filtros de Búsqueda</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" style={{ fontSize: '0.75rem' }}>Nombre / País</label>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '18px', color: 'var(--text-secondary)' }} />
              <input 
                type="text" 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                className="form-input" 
                style={{ paddingLeft: '36px', marginTop: '4px' }} 
                placeholder="Buscar por jugador o país..." 
              />
            </div>
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" style={{ fontSize: '0.75rem' }}>Equipo</label>
            <select value={filterTeam} onChange={(e) => setFilterTeam(e.target.value)} className="form-select" style={{ marginTop: '4px' }}>
              <option value="">Todos los Equipos</option>
              {teams.map(t => (
                <option key={t.id} value={t.id}>{t.nombre}</option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" style={{ fontSize: '0.75rem' }}>Posición</label>
            <select value={filterPos} onChange={(e) => setFilterPos(e.target.value)} className="form-select" style={{ marginTop: '4px' }}>
              <option value="">Todas las Posiciones</option>
              <option value="POR">Porteros (POR)</option>
              <option value="MC">Mediocampistas (MC)</option>
              <option value="DEL">Delanteros (DEL)</option>
              <option value="DFC">Defensas (DFC)</option>
            </select>
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" style={{ fontSize: '0.75rem' }}>Media mínima: {filterMedia}</label>
            <input 
              type="range" 
              min="1" 
              max="99" 
              value={filterMedia} 
              onChange={(e) => setFilterMedia(parseInt(e.target.value))} 
              className="form-input" 
              style={{ padding: '0', height: '38px', cursor: 'pointer', marginTop: '4px' }}
            />
          </div>
        </div>
      </div>

      {/* Players List Grid / Table */}
      {filteredPlayers.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
          <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '8px' }}>🔍</span>
          No se encontraron jugadores que coincidan con los filtros de búsqueda.
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: '8px', overflowX: 'auto' }}>
          <table className="modern-table" style={{ margin: 0 }}>
            <thead>
              <tr>
                <th style={{ width: '80px' }}>Carta</th>
                <th>Jugador</th>
                <th>Edad</th>
                <th>Posición</th>
                <th>Media</th>
                <th>Nacionalidad</th>
                <th>Equipo</th>
                <th style={{ textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredPlayers.map((player) => (
                <tr key={player.id} className="animate-fade-in">
                  <td>
                    {player.cartaId ? (
                      <div style={{
                        background: 'linear-gradient(135deg, var(--color-gold-g1), var(--color-gold-g2))',
                        width: '36px',
                        height: '48px',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        color: '#000',
                        fontSize: '0.7rem',
                        boxShadow: '0 0 10px rgba(241, 196, 15, 0.3)'
                      }}>
                        FUT
                      </div>
                    ) : (
                      <div style={{
                        border: '1px dashed var(--border-glass)',
                        width: '36px',
                        height: '48px',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-muted)',
                        fontSize: '0.7rem',
                      }}>
                        --
                      </div>
                    )}
                  </td>
                  <td style={{ fontWeight: 700 }}>{player.nombre}</td>
                  <td>{player.edad} años</td>
                  <td>
                    <span style={{
                      background: 'rgba(255,255,255,0.05)',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      color: 'var(--color-gold)'
                    }}>
                      {player.posicion}
                    </span>
                  </td>
                  <td style={{ fontWeight: 800, fontSize: '1.1rem' }}>{player.media}</td>
                  <td>{player.nacionalidad}</td>
                  <td style={{ fontWeight: 600 }}>{player.equipoNombre || 'Agente Libre'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                      <button 
                        onClick={() => handleOpenEdit(player)}
                        style={{ background: 'rgba(255, 255, 255, 0.04)', border: '1px solid var(--border-glass)', borderRadius: '6px', padding: '8px', cursor: 'pointer', color: 'var(--accent-cyan)' }}
                        title="Editar Jugador"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(player.id)}
                        style={{ background: 'rgba(255, 255, 255, 0.04)', border: '1px solid var(--border-glass)', borderRadius: '6px', padding: '8px', cursor: 'pointer', color: 'var(--accent-red)' }}
                        title="Eliminar Jugador"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};

export default Jugadores;
