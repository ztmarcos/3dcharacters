import React from 'react'

const CharacterSelector = ({ 
  characters, 
  selectedCharacter, 
  onCharacterSelect, 
  onToggleVisibility,
  isRandomMode,
  onGenerateRandom,
  onGenerateAnother,
  onResetToAll
}) => {
  const visibleCharacters = characters.filter(char => char.visible !== false)
  const hiddenCharacters = characters.filter(char => char.visible === false)

  return (
    <div style={{
      position: 'absolute',
      top: '20px',
      left: '20px',
      background: 'rgba(255, 255, 255, 0.95)',
      padding: '20px',
      borderRadius: '15px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      maxWidth: '320px',
      fontFamily: 'Arial, sans-serif',
      maxHeight: '80vh',
      overflowY: 'auto'
    }}>
      <h2 style={{ 
        margin: '0 0 20px 0', 
        color: '#333',
        fontSize: '18px',
        textAlign: 'center',
        borderBottom: '2px solid #667eea',
        paddingBottom: '10px'
      }}>
        🎭 Seleccionar Personaje
      </h2>

      {/* Simple Random Controls */}
      <div style={{ 
        marginBottom: '20px', 
        padding: '15px', 
        background: isRandomMode ? 'rgba(255, 107, 107, 0.1)' : 'rgba(78, 205, 196, 0.1)', 
        borderRadius: '10px',
        border: `1px solid ${isRandomMode ? 'rgba(255, 107, 107, 0.3)' : 'rgba(78, 205, 196, 0.3)'}`,
        textAlign: 'center'
      }}>
        <h3 style={{ 
          margin: '0 0 15px 0', 
          color: '#333',
          fontSize: '16px',
          fontWeight: 'bold'
        }}>
          🎲 Generación Aleatoria
        </h3>
        
        {/* Main Random Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            onClick={onGenerateRandom}
            style={{
              padding: '12px 20px',
              background: '#4ecdc4',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
              transition: 'all 0.2s ease'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            title="Generar un personaje aleatorio"
          >
            🎲 Generar Aleatorio
          </button>
          
          {isRandomMode && (
            <button
              onClick={onGenerateAnother}
              style={{
                padding: '12px 20px',
                background: '#ffa500',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              title="Agregar otro personaje aleatorio (sin ocultar los anteriores)"
            >
              ➕ Agregar Otro
            </button>
          )}
          
          <button
            onClick={onResetToAll}
            style={{
              padding: '12px 20px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
              transition: 'all 0.2s ease'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            title="Mostrar todos los personajes"
          >
            👥 Reset (Mostrar Todos)
          </button>
        </div>
        
        <p style={{ 
          margin: '15px 0 0 0', 
          color: '#666',
          fontSize: '12px',
          lineHeight: '1.4'
        }}>
          {isRandomMode 
            ? `🎯 Personajes visibles: ${visibleCharacters.length} • Ocultos: ${hiddenCharacters.length}`
            : '💡 Presiona "Generar Aleatorio" para sorprenderte'
          }
        </p>
      </div>
      
      {/* Character List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {characters.map((character) => (
          <div
            key={character.id}
            style={{
              padding: '15px',
              borderRadius: '10px',
              border: selectedCharacter === character.id ? '2px solid #667eea' : '1px solid #ddd',
              background: selectedCharacter === character.id ? 'rgba(102, 126, 234, 0.1)' : 'rgba(255, 255, 255, 0.8)',
              transition: 'all 0.2s ease',
              transform: selectedCharacter === character.id ? 'scale(1.02)' : 'scale(1)',
              opacity: character.visible === false ? 0.5 : 1
            }}
          >
            {/* Character Header with Visibility Toggle */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: '10px' 
            }}>
              <h3 
                style={{ 
                  margin: '0', 
                  color: '#333',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
                onClick={() => onCharacterSelect(character.id)}
                onMouseOver={(e) => e.target.style.color = '#667eea'}
                onMouseOut={(e) => e.target.style.color = '#333'}
              >
                {character.name}
              </h3>
              
              <button
                onClick={() => onToggleVisibility(character.id)}
                style={{
                  padding: '4px 8px',
                  background: character.visible === false ? '#ff6b6b' : '#4ecdc4',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '10px',
                  fontWeight: 'bold',
                  transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                title={character.visible === false ? 'Mostrar personaje' : 'Ocultar personaje'}
              >
                {character.visible === false ? '👁️' : '🙈'}
              </button>
            </div>
            
            <p style={{ 
              margin: '0 0 10px 0', 
              color: '#666',
              fontSize: '12px',
              lineHeight: '1.4'
            }}>
              {character.description}
            </p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '10px' }}>
              {character.accessories.map((accessory, index) => (
                <span
                  key={index}
                  style={{
                    padding: '4px 8px',
                    background: '#667eea',
                    color: 'white',
                    borderRadius: '12px',
                    fontSize: '10px',
                    fontWeight: 'bold'
                  }}
                >
                  {accessory}
                </span>
              ))}
            </div>
            
            <div style={{ 
              display: 'flex',
              gap: '8px',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              {/* Color indicators */}
              <div style={{ display: 'flex', gap: '4px' }}>
                <div style={{ 
                  width: '12px', 
                  height: '12px', 
                  borderRadius: '50%', 
                  background: character.colors.head 
                }}></div>
                <div style={{ 
                  width: '12px', 
                  height: '12px', 
                  borderRadius: '50%', 
                  background: character.colors.torso 
                }}></div>
                <div style={{ 
                  width: '12px', 
                  height: '12px', 
                  borderRadius: '50%', 
                  background: character.colors.legs 
                }}></div>
              </div>
              
              {/* Status indicator */}
              <div style={{
                fontSize: '10px',
                color: character.visible === false ? '#ff6b6b' : '#4ecdc4',
                fontWeight: 'bold'
              }}>
                {character.visible === false ? 'OCULTO' : 'VISIBLE'}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ 
        marginTop: '20px', 
        padding: '15px', 
        background: 'rgba(102, 126, 234, 0.1)', 
        borderRadius: '10px',
        fontSize: '12px',
        color: '#666',
        textAlign: 'center'
      }}>
        {isRandomMode ? (
          '🎲 Modo aleatorio activo • Los personajes se acumulan al generar más • Usa los botones 🙈 para ocultar individualmente'
        ) : (
          '💡 Haz clic en el nombre para seleccionar • Botón para mostrar/ocultar'
        )}
      </div>
    </div>
  )
}

export default CharacterSelector
