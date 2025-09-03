import React from 'react'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

const LegoCharacter = ({ position, rotation, scale }) => {
  const groupRef = useRef()

  useFrame((state) => {
    // Add subtle floating animation
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Head */}
      <mesh position={[0, 1.8, 0]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color="#FFD700" />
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
        <meshStandardMaterial color="#FF0000" />
      </mesh>
      
      {/* Arms */}
      <mesh position={[0.9, 1.2, 0]}>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      <mesh position={[-0.9, 1.2, 0]}>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      
      {/* Hands */}
      <mesh position={[1.05, 0.6, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      <mesh position={[-1.05, 0.6, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      
      {/* Legs */}
      <mesh position={[0.3, 0.3, 0]}>
        <boxGeometry args={[0.4, 0.6, 0.4]} />
        <meshStandardMaterial color="#0000FF" />
      </mesh>
      <mesh position={[-0.3, 0.3, 0]}>
        <boxGeometry args={[0.4, 0.6, 0.4]} />
        <meshStandardMaterial color="#0000FF" />
      </mesh>
      
      {/* Feet */}
      <mesh position={[0.3, 0, 0.1]}>
        <boxGeometry args={[0.5, 0.2, 0.6]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[-0.3, 0, 0.1]}>
        <boxGeometry args={[0.5, 0.2, 0.6]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      
      {/* Belt */}
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[1.2, 0.1, 0.6]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      
      {/* Belt buckle */}
      <mesh position={[0, 0.9, 0.35]}>
        <boxGeometry args={[0.3, 0.1, 0.1]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
    </group>
  )
}

export default LegoCharacter
