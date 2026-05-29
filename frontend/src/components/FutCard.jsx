import React from 'react';

const FutCard = ({ player, card, size = 'medium' }) => {
  // Try to grab the card from player model if not passed explicitly
  if (!card && player?.carta) {
    card = player.carta;
  }

  // If no card data is available, render a premium placeholder
  if (!card) {
    return (
      <div 
        className="fut-card-container animate-fade-in" 
        style={{ 
          width: size === 'small' ? '180px' : '240px', 
          height: size === 'small' ? '250px' : '340px' 
        }}
      >
        <div className="glass-panel" style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          borderStyle: 'dashed',
          borderWidth: '2px',
          borderColor: 'rgba(255, 255, 255, 0.15)',
          color: 'var(--text-secondary)',
          padding: '16px'
        }}>
          <span style={{ fontSize: '2.2rem', marginBottom: '8px', filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.1))' }}>⚡</span>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>SIN CARTA FUT</p>
          <span style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '4px' }}>{player?.nombre || 'Jugador'}</span>
        </div>
      </div>
    );
  }

  const rarityClass = `card-${card.rareza?.toLowerCase() || 'oro'}`;
  const isSmall = size === 'small';

  // Make text contrast nice: Gold and Silver skins look better with dark/charcoal text.
  const isDarkSkinText = card.rareza?.toLowerCase() === 'oro' || card.rareza?.toLowerCase() === 'plata';
  const textColor = isDarkSkinText ? '#0f1423' : '#ffffff';

  return (
    <div 
      className="fut-card-container animate-fade-in" 
      style={{
        width: isSmall ? '170px' : '240px',
        height: isSmall ? '240px' : '340px'
      }}
    >
      <div className={`fut-card ${rarityClass}`} style={{ color: textColor }}>
        {/* Top stats & Position */}
        <div style={{
          display: 'flex',
          padding: isSmall ? '10px 12px 0 12px' : '16px 18px 0 18px',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          height: '35%'
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            lineHeight: 1.1
          }}>
            <span style={{ fontSize: isSmall ? '1.5rem' : '2.1rem', fontWeight: 800 }}>
              {player?.media || card.jugadorMedia || '--'}
            </span>
            <span style={{ 
              fontSize: isSmall ? '0.7rem' : '0.85rem', 
              fontWeight: 800, 
              opacity: 0.8, 
              marginTop: '1px',
              letterSpacing: '0.5px' 
            }}>
              {player?.posicion || card.jugadorPosicion || '--'}
            </span>
          </div>

          <div style={{
            fontSize: isSmall ? '1.4rem' : '2rem',
            opacity: 0.2
          }}>⚽</div>
        </div>

        {/* Player Name */}
        <div style={{
          textAlign: 'center',
          fontWeight: 800,
          fontSize: isSmall ? '0.85rem' : '1.15rem',
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          padding: '0 12px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }}>
          {player?.nombre || card.jugadorNombre || 'Jugador'}
        </div>

        {/* Divider line */}
        <div style={{
          height: '2px',
          width: '75%',
          background: 'currentColor',
          opacity: 0.35,
          margin: '4px auto'
        }} />

        {/* Core Attributes Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: isSmall ? '2px 8px' : '4px 16px',
          padding: isSmall ? '4px 16px' : '8px 24px',
          fontSize: isSmall ? '0.75rem' : '0.9rem',
          fontWeight: 800
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '2px' }}>
            <span style={{ opacity: 0.7 }}>PAC</span>
            <span>{card.ritmo}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '2px' }}>
            <span style={{ opacity: 0.7 }}>DEF</span>
            <span>{card.defensa}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '2px' }}>
            <span style={{ opacity: 0.7 }}>SHO</span>
            <span>{card.tiro}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '2px' }}>
            <span style={{ opacity: 0.7 }}>PHY</span>
            <span>{card.fisico}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gridColumn: 'span 2', paddingBottom: '2px' }}>
            <span style={{ opacity: 0.7 }}>PAS</span>
            <span>{card.pase}</span>
          </div>
        </div>

        {/* Team Details & Nationality */}
        <div style={{
          marginTop: 'auto',
          paddingBottom: isSmall ? '12px' : '16px',
          textAlign: 'center',
          fontSize: isSmall ? '0.65rem' : '0.75rem',
          fontWeight: 700,
          opacity: 0.95
        }}>
          <div style={{ letterSpacing: '0.5px' }}>{player?.nacionalidad || card.jugadorNacionalidad || '--'}</div>
          <div style={{ 
            fontWeight: 800, 
            marginTop: '2px',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            fontSize: isSmall ? '0.6rem' : '0.7rem' 
          }}>
            {player?.equipoNombre || card.equipoNombre || 'Agente Libre'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FutCard;
