import React from 'react'

const ControlPanel = ({
  position,
  rotation,
  scale,
  onPositionChange,
  onRotationChange,
  onScaleChange,
  selectedCharacter,
  onReset,
  isEditing,
  onToggleEditing,
  isRandomMode
}) => {
  const handlePositionChange = (axis, value) => {
    const newPosition = [...position]
    newPosition[axis] = parseFloat(value)
    onPositionChange(newPosition)
  }

  const handleRotationChange = (axis, value) => {
    const newRotation = [...rotation]
    newRotation[axis] = parseFloat(value)
    onRotationChange(newRotation)
  }

  const handleScaleChange = (value) => {
    onScaleChange(parseFloat(value))
  }

  const resetToDefault = () => {
    if (onReset) {
      onReset()
    }
  }

  if (!selectedCharacter) {
    return (
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '20px',
        borderRadius: '15px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        minWidth: '300px',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center'
      }}>
        <h2 style={{ 
          margin: '0 0 20px 0', 
          color: '#333',
          fontSize: '18px',
          borderBottom: '2px solid #667eea',
          paddingBottom: '10px'
        }}>
          🎮 Controles del Personaje
        </h2>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Selecciona un personaje para comenzar a editarlo
        </p>
      </div>
    )
  }

  return (
    <div style={{
      position: 'absolute',
      top: '20px',
      right: '20px',
      background: 'rgba(255, 255, 255, 0.95)',
      padding: '20px',
      borderRadius: '15px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      minWidth: '300px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h2 style={{ 
          margin: '0', 
          color: '#333',
          fontSize: '18px',
          borderBottom: '2px solid #667eea',
          paddingBottom: '10px'
        }}>
          🎮 Controles del Personaje
        </h2>
        
        <button
          onClick={onToggleEditing}
          style={{
            padding: '8px 12px',
            background: isEditing ? '#ff6b6b' : '#4ecdc4',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 'bold',
            transition: 'all 0.2s ease'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          title={isEditing ? 'Desactivar modo edición' : 'Activar modo edición'}
        >
          {isEditing ? '✋ Pausar' : '✏️ Editar'}
        </button>
      </div>

      {/* Character Info */}
      <div style={{ 
        marginBottom: '20px', 
        padding: '15px', 
        background: 'rgba(102, 126, 234, 0.1)', 
        borderRadius: '10px',
        border: '1px solid rgba(102, 126, 234, 0.3)'
      }}>
        <h3 style={{ 
          margin: '0 0 8px 0', 
          color: '#333',
          fontSize: '16px',
          fontWeight: 'bold',
          textAlign: 'center'
        }}>
          {selectedCharacter.name}
        </h3>
        <p style={{ 
          margin: '0 0 10px 0', 
          color: '#666',
          fontSize: '12px',
          textAlign: 'center'
        }}>
          {selectedCharacter.description}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', justifyContent: 'center' }}>
          {selectedCharacter.accessories.map((accessory, index) => (
            <span
              key={index}
              style={{
                padding: '3px 8px',
                background: '#667eea',
                color: 'white',
                borderRadius: '10px',
                fontSize: '10px',
                fontWeight: 'bold'
              }}
            >
              {accessory}
            </span>
          ))}
        </div>
      </div>

      {/* Random Mode Indicator */}
      {isRandomMode && (
        <div style={{ 
          marginBottom: '20px', 
          padding: '10px', 
          background: 'rgba(255, 107, 107, 0.2)', 
          borderRadius: '8px',
          border: '1px solid rgba(255, 107, 107, 0.5)',
          textAlign: 'center'
        }}>
          <p style={{ margin: '0', color: '#d63384', fontSize: '12px', fontWeight: 'bold' }}>
            🎲 Modo Aleatorio Activo
          </p>
        </div>
      )}
      
      {/* Edit Mode Warning */}
      {!isEditing && (
        <div style={{ 
          marginBottom: '20px', 
          padding: '10px', 
          background: 'rgba(255, 193, 7, 0.2)', 
          borderRadius: '8px',
          border: '1px solid rgba(255, 193, 7, 0.5)',
          textAlign: 'center'
        }}>
          <p style={{ margin: '0', color: '#856404', fontSize: '12px' }}>
            ⚠️ Activa el modo edición para mover el personaje
          </p>
        </div>
      )}
      
      {/* Position Controls */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#555', fontSize: '14px' }}>Posición</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ minWidth: '20px', color: '#FF6B6B' }}>X:</span>
            <input
              type="range"
              min="-15"
              max="15"
              step="0.1"
              value={position[0]}
              onChange={(e) => handlePositionChange(0, e.target.value)}
              style={{ flex: 1 }}
              disabled={!isEditing}
            />
            <span style={{ minWidth: '40px', textAlign: 'right', fontSize: '12px' }}>
              {position[0].toFixed(1)}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ minWidth: '20px', color: '#4ECDC4' }}>Y:</span>
            <input
              type="range"
              min="-5"
              max="5"
              step="0.1"
              value={position[1]}
              onChange={(e) => handlePositionChange(1, e.target.value)}
              style={{ flex: 1 }}
              disabled={!isEditing}
            />
            <span style={{ minWidth: '40px', textAlign: 'right', fontSize: '12px' }}>
              {position[1].toFixed(1)}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ minWidth: '20px', color: '#45B7D1' }}>Z:</span>
            <input
              type="range"
              min="-15"
              max="15"
              step="0.1"
              value={position[2]}
              onChange={(e) => handlePositionChange(2, e.target.value)}
              style={{ flex: 1 }}
              disabled={!isEditing}
            />
            <span style={{ minWidth: '40px', textAlign: 'right', fontSize: '12px' }}>
              {position[2].toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      {/* Rotation Controls */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#555', fontSize: '14px' }}>Rotación</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ minWidth: '20px', color: '#FF6B6B' }}>X:</span>
            <input
              type="range"
              min="-Math.PI"
              max="Math.PI"
              step="0.1"
              value={rotation[0]}
              onChange={(e) => handleRotationChange(0, e.target.value)}
              style={{ flex: 1 }}
              disabled={!isEditing}
            />
            <span style={{ minWidth: '40px', textAlign: 'right', fontSize: '12px' }}>
              {(rotation[0] * 180 / Math.PI).toFixed(0)}°
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ minWidth: '20px', color: '#4ECDC4' }}>Y:</span>
            <input
              type="range"
              min="-Math.PI"
              max="Math.PI"
              step="0.1"
              value={rotation[1]}
              onChange={(e) => handleRotationChange(1, e.target.value)}
              style={{ flex: 1 }}
              disabled={!isEditing}
            />
            <span style={{ minWidth: '40px', textAlign: 'right', fontSize: '12px' }}>
              {(rotation[1] * 180 / Math.PI).toFixed(0)}°
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ minWidth: '20px', color: '#45B7D1' }}>Z:</span>
            <input
              type="range"
              min="-Math.PI"
              max="Math.PI"
              step="0.1"
              value={rotation[2]}
              onChange={(e) => handleRotationChange(2, e.target.value)}
              style={{ flex: 1 }}
              disabled={!isEditing}
            />
            <span style={{ minWidth: '20px', textAlign: 'right', fontSize: '12px' }}>
              {(rotation[2] * 180 / Math.PI).toFixed(0)}°
            </span>
          </div>
        </div>
      </div>

      {/* Scale Control */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#555', fontSize: '14px' }}>Escala</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input
            type="range"
            min="0.1"
            max="3"
            step="0.1"
            value={scale}
            onChange={(e) => handleScaleChange(e.target.value)}
            style={{ flex: 1 }}
            disabled={!isEditing}
          />
          <span style={{ minWidth: '40px', textAlign: 'right', fontSize: '12px' }}>
            {scale.toFixed(1)}x
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <button
          onClick={resetToDefault}
          style={{
            width: '100%',
            padding: '12px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold',
            transition: 'transform 0.2s ease'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          🔄 Restablecer
        </button>
      </div>

      {/* Instructions */}
      <div style={{ 
        padding: '10px', 
        background: 'rgba(102, 126, 234, 0.1)', 
        borderRadius: '8px',
        fontSize: '11px',
        color: '#666',
        textAlign: 'center'
      }}>
        {isRandomMode ? (
          '🎲 Modo aleatorio activo • Usa el panel izquierdo para agregar más personajes'
        ) : isEditing ? (
          '💡 Modo edición activo • Mueve los controles para cambiar el personaje'
        ) : (
          '💡 Usa el mouse para rotar cámara, scroll para zoom, arrastra para mover'
        )}
      </div>
    </div>
  )
}

export default ControlPanel
