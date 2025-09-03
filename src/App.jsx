import React, { useState, useEffect, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Grid } from '@react-three/drei'
import EnhancedLegoCharacter from './components/EnhancedLegoCharacter'
import ControlPanel from './components/ControlPanel'
import CharacterSelector from './components/CharacterSelector'
import { characters } from './data/characters'

function App() {
  const [charactersData, setCharactersData] = useState(characters)
  const [selectedCharacter, setSelectedCharacter] = useState(5)
  const [characterPosition, setCharacterPosition] = useState([0, 0, 0])
  const [characterRotation, setCharacterRotation] = useState([0, 0, 0])
  const [characterScale, setCharacterScale] = useState(1)
  const [isEditing, setIsEditing] = useState(false)
  const [isRandomMode, setIsRandomMode] = useState(false)

  // Update controls when character is selected
  useEffect(() => {
    const character = charactersData.find(c => c.id === selectedCharacter)
    if (character) {
      setCharacterPosition([...character.position])
      setCharacterRotation([...character.rotation])
      setCharacterScale(character.scale)
    }
  }, [selectedCharacter])

  const handleCharacterSelect = useCallback((characterId) => {
    setSelectedCharacter(characterId)
    setIsEditing(false)
  }, [])

  const handlePositionChange = useCallback((newPosition) => {
    setCharacterPosition(newPosition)
    setCharactersData(prev => 
      prev.map(char => 
        char.id === selectedCharacter 
          ? { ...char, position: newPosition }
          : char
      )
    )
  }, [selectedCharacter])

  const handleRotationChange = useCallback((newRotation) => {
    setCharacterRotation(newRotation)
    setCharactersData(prev => 
      prev.map(char => 
        char.id === selectedCharacter 
          ? { ...char, rotation: newRotation }
          : char
      )
    )
  }, [selectedCharacter])

  const handleScaleChange = useCallback((newScale) => {
    setCharacterScale(newScale)
    setCharactersData(prev => 
      prev.map(char => 
        char.id === selectedCharacter 
          ? { ...char, scale: newScale }
          : char
      )
    )
  }, [selectedCharacter])

  const resetToDefault = useCallback(() => {
    const character = charactersData.find(c => c.id === selectedCharacter)
    if (character) {
      const defaultPosition = [...character.position]
      const defaultRotation = [...character.rotation]
      const defaultScale = character.scale
      
      setCharacterPosition(defaultPosition)
      setCharacterRotation(defaultRotation)
      setCharacterScale(defaultScale)
      
      setCharactersData(prev => 
        prev.map(char => 
          char.id === selectedCharacter 
            ? { 
                ...char, 
                position: defaultPosition, 
                rotation: defaultRotation, 
                scale: defaultScale 
              }
            : char
        )
      )
    }
  }, [selectedCharacter, charactersData])

  const toggleCharacterVisibility = useCallback((characterId) => {
    setCharactersData(prev => 
      prev.map(char => 
        char.id === characterId 
          ? { ...char, visible: !char.visible }
          : char
      )
    )
  }, [])

  const getSelectedCharacter = useCallback(() => {
    return charactersData.find(c => c.id === selectedCharacter)
  }, [charactersData, selectedCharacter])

  // Simple random character generation
  const generateRandom = useCallback(() => {
    // Hide all characters first
    setCharactersData(prev => 
      prev.map(char => ({ ...char, visible: false }))
    )
    
    // Select one random character
    const randomIndex = Math.floor(Math.random() * characters.length)
    const randomCharacter = characters[randomIndex]
    
    // Make it visible and select it
    setCharactersData(prev => 
      prev.map(char => 
        char.id === randomCharacter.id 
          ? { ...char, visible: true }
          : char
      )
    )
    
    setSelectedCharacter(randomCharacter.id)
    setIsEditing(false)
    setIsRandomMode(true)
    
    // Update controls
    setCharacterPosition([...randomCharacter.position])
    setCharacterRotation([...randomCharacter.rotation])
    setCharacterScale(randomCharacter.scale)
  }, [])

  // Generate another random character (without hiding previous ones)
  const generateAnother = useCallback(() => {
    if (!isRandomMode) return
    
    // Get currently visible characters
    const visibleCharacters = charactersData.filter(char => char.visible === true)
    
    // Get characters that are not currently visible
    const hiddenCharacters = charactersData.filter(char => char.visible !== true)
    
    if (hiddenCharacters.length === 0) {
      // If all characters are visible, just select a random one
      const randomIndex = Math.floor(Math.random() * characters.length)
      const randomCharacter = characters[randomIndex]
      setSelectedCharacter(randomCharacter.id)
      setIsEditing(false)
      
      // Update controls
      setCharacterPosition([...randomCharacter.position])
      setCharacterRotation([...randomCharacter.rotation])
      setCharacterScale(randomCharacter.scale)
      return
    }
    
    // Select one random character from hidden ones
    const randomIndex = Math.floor(Math.random() * hiddenCharacters.length)
    const randomCharacter = hiddenCharacters[randomIndex]
    
    // Make it visible and select it (without hiding others)
    setCharactersData(prev => 
      prev.map(char => 
        char.id === randomCharacter.id 
          ? { ...char, visible: true }
          : char
      )
    )
    
    setSelectedCharacter(randomCharacter.id)
    setIsEditing(false)
    
    // Update controls
    setCharacterPosition([...randomCharacter.position])
    setCharacterRotation([...randomCharacter.rotation])
    setCharacterScale(randomCharacter.scale)
  }, [isRandomMode, charactersData])

  // Reset to show all characters
  const resetToAll = useCallback(() => {
    setCharactersData(prev => 
      prev.map(char => ({ ...char, visible: true }))
    )
    setIsRandomMode(false)
  }, [])

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <Canvas
        camera={{ position: [15, 8, 15], fov: 60 }}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: false }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        <pointLight position={[10, -10, 10]} intensity={0.3} />
        
        {/* Render all visible characters */}
        {charactersData
          .filter(character => character.visible !== false)
          .map((character) => (
            <EnhancedLegoCharacter
              key={character.id}
              character={character}
              isSelected={selectedCharacter === character.id}
              onClick={handleCharacterSelect}
            />
          ))}
        
        <Grid args={[40, 40]} cellSize={1} cellThickness={0.5} cellColor="#6f6f6f" sectionSize={5} sectionThickness={1} sectionColor="#9d4b4b" fadeDistance={25} fadeStrength={1} followCamera={false} />
        
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={5}
          maxDistance={50}
          target={[0, 1, 0]}
        />
        
        <Environment preset="sunset" />
      </Canvas>
      
      {/* Character Selector Panel */}
      <CharacterSelector
        characters={charactersData}
        selectedCharacter={selectedCharacter}
        onCharacterSelect={handleCharacterSelect}
        onToggleVisibility={toggleCharacterVisibility}
        isRandomMode={isRandomMode}
        onGenerateRandom={generateRandom}
        onGenerateAnother={generateAnother}
        onResetToAll={resetToAll}
      />
      
      {/* Control Panel for selected character */}
      <ControlPanel
        position={characterPosition}
        rotation={characterRotation}
        scale={characterScale}
        onPositionChange={handlePositionChange}
        onRotationChange={handleRotationChange}
        onScaleChange={handleScaleChange}
        selectedCharacter={getSelectedCharacter()}
        onReset={resetToDefault}
        isEditing={isEditing}
        onToggleEditing={() => setIsEditing(!isEditing)}
        isRandomMode={isRandomMode}
        onGenerateAnother={generateAnother}
      />
    </div>
  )
}

export default App
