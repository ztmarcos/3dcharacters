import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

const EnhancedLegoCharacter = ({ character, isSelected, onClick }) => {
  const groupRef = useRef()

  useFrame((state) => {
    // Add subtle floating animation
    if (groupRef.current) {
      const baseY = character.position[1]
      groupRef.current.position.y = baseY + Math.sin(state.clock.elapsedTime * 2 + character.id) * 0.1
    }
  })

  const handleClick = () => {
    if (onClick) {
      onClick(character.id)
    }
  }

  return (
    <group 
      ref={groupRef} 
      position={character.position} 
      rotation={character.rotation} 
      scale={character.scale}
      onClick={handleClick}
    >
      {/* Head */}
      <mesh position={[0, 1.8, 0]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color={character.colors.head} />
      </mesh>
      
      {/* Eyes */}
      <mesh position={[0.2, 1.85, 0.35]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[-0.2, 1.85, 0.35]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      
      {/* Smile */}
      <mesh position={[0, 1.7, 0.35]}>
        <cylinderGeometry args={[0.15, 0.15, 0.05, 8]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      
      {/* Torso */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[1.2, 1.2, 0.6]} />
        <meshStandardMaterial color={character.colors.torso} />
      </mesh>
      
      {/* Arms */}
      <mesh position={[0.9, 1.2, 0]}>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color={character.colors.arms} />
      </mesh>
      <mesh position={[-0.9, 1.2, 0]}>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color={character.colors.arms} />
      </mesh>
      
      {/* Hands */}
      <mesh position={[1.05, 0.6, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color={character.colors.arms} />
      </mesh>
      <mesh position={[-1.05, 0.6, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color={character.colors.arms} />
      </mesh>
      
      {/* Legs */}
      <mesh position={[0.3, 0.3, 0]}>
        <boxGeometry args={[0.4, 0.6, 0.4]} />
        <meshStandardMaterial color={character.colors.legs} />
      </mesh>
      <mesh position={[-0.3, 0.3, 0]}>
        <boxGeometry args={[0.4, 0.6, 0.4]} />
        <meshStandardMaterial color={character.colors.legs} />
      </mesh>
      
      {/* Feet */}
      <mesh position={[0.3, 0, 0.1]}>
        <boxGeometry args={[0.5, 0.2, 0.6]} />
        <meshStandardMaterial color={character.colors.feet} />
      </mesh>
      <mesh position={[-0.3, 0, 0.1]}>
        <boxGeometry args={[0.5, 0.2, 0.6]} />
        <meshStandardMaterial color={character.colors.feet} />
      </mesh>
      
      {/* Belt */}
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[1.2, 0.1, 0.6]} />
        <meshStandardMaterial color={character.colors.belt} />
      </mesh>
      
      {/* Belt buckle */}
      <mesh position={[0, 0.9, 0.35]}>
        <boxGeometry args={[0.3, 0.1, 0.1]} />
        <meshStandardMaterial color={character.colors.buckle} />
      </mesh>

      {/* Accessories based on character type */}
      {character.accessories.includes("cape") && (
        <mesh position={[0, 1.2, -0.4]}>
          <boxGeometry args={[1.4, 1.4, 0.1]} />
          <meshStandardMaterial color="#8B0000" />
        </mesh>
      )}

      {character.accessories.includes("mask") && (
        <mesh position={[0, 1.8, 0.35]}>
          <cylinderGeometry args={[0.4, 0.4, 0.05, 8]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      )}

      {character.accessories.includes("sword") && (
        <mesh position={[1.2, 0.8, 0]}>
          <boxGeometry args={[0.1, 1.5, 0.1]} />
          <meshStandardMaterial color="#C0C0C0" />
        </mesh>
      )}

      {character.accessories.includes("hood") && (
        <mesh position={[0, 2.1, 0]}>
          <cylinderGeometry args={[0.6, 0.8, 0.3, 8]} />
          <meshStandardMaterial color="#2F2F2F" />
        </mesh>
      )}

      {character.accessories.includes("crown") && (
        <mesh position={[0, 2.3, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.2, 8]} />
          <meshStandardMaterial color="#FFD700" />
        </mesh>
      )}

      {character.accessories.includes("wings") && (
        <>
          <mesh position={[0.8, 1.5, 0]}>
            <boxGeometry args={[0.1, 0.8, 0.6]} />
            <meshStandardMaterial color="#FFB6C1" />
          </mesh>
          <mesh position={[-0.8, 1.5, 0]}>
            <boxGeometry args={[0.1, 0.8, 0.6]} />
            <meshStandardMaterial color="#FFB6C1" />
          </mesh>
        </>
      )}

      {character.accessories.includes("antenna") && (
        <mesh position={[0, 2.2, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
          <meshStandardMaterial color="#FFD700" />
        </mesh>
      )}

      {character.accessories.includes("lights") && (
        <>
          <mesh position={[0.3, 1.5, 0.35]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color="#FF4500" emissive="#FF4500" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[-0.3, 1.5, 0.35]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color="#FF4500" emissive="#FF4500" emissiveIntensity={0.5} />
          </mesh>
        </>
      )}

      {character.accessories.includes("eyePatch") && (
        <mesh position={[0.2, 1.85, 0.35]}>
          <cylinderGeometry args={[0.1, 0.1, 0.05, 8]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      )}

      {character.accessories.includes("hat") && (
        <mesh position={[0, 2.2, 0]}>
          <cylinderGeometry args={[0.5, 0.6, 0.2, 8]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
      )}

      {character.accessories.includes("staff") && (
        <mesh position={[-1.2, 0.8, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 1.8, 8]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
      )}

      {character.accessories.includes("robe") && (
        <mesh position={[0, 0.6, 0]}>
          <cylinderGeometry args={[1.5, 1.5, 1.2, 8]} />
          <meshStandardMaterial color="#9932CC" transparent opacity={0.8} />
        </mesh>
      )}

      {character.accessories.includes("helmet") && (
        <mesh position={[0, 2.1, 0]}>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshStandardMaterial color="#FFA500" />
        </mesh>
      )}

      {character.accessories.includes("gloves") && (
        <>
          <mesh position={[1.05, 0.6, 0]}>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          <mesh position={[-1.05, 0.6, 0]}>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
        </>
      )}

      {character.accessories.includes("goggles") && (
        <>
          <mesh position={[0.15, 1.8, 0.35]}>
            <torusGeometry args={[0.12, 0.03, 8, 16]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          <mesh position={[-0.15, 1.8, 0.35]}>
            <torusGeometry args={[0.12, 0.03, 8, 16]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
        </>
      )}

      {character.accessories.includes("labCoat") && (
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[1.4, 1.2, 0.1]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
      )}

      {character.accessories.includes("axe") && (
        <mesh position={[1.2, 0.8, 0]}>
          <boxGeometry args={[0.1, 1.2, 0.1]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
      )}

      {character.accessories.includes("spots") && (
        <>
          <mesh position={[0.2, 1.6, 0.35]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color="#FF4500" />
          </mesh>
          <mesh position={[-0.2, 1.6, 0.35]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color="#FF4500" />
          </mesh>
        </>
      )}

      {/* Selection indicator */}
      {isSelected && (
        <mesh position={[0, 0, 0]}>
          <ringGeometry args={[1.5, 1.8, 32]} />
          <meshBasicMaterial color="#FFD700" transparent opacity={0.6} />
        </mesh>
      )}
    </group>
  )
}

export default EnhancedLegoCharacter
