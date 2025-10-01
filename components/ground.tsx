"use client"

import { RigidBody } from "@react-three/rapier"
import { MeshReflectorMaterial } from "@react-three/drei"

export function Ground() {
  return (
    <RigidBody type="fixed" colliders="cuboid" friction={2}>
      <mesh receiveShadow position={[0, -0.5, 0]}>
        <boxGeometry args={[50, 1, 50]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={2048}
          mixBlur={1}
          mixStrength={40}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#3a3a3a"
          metalness={0.5}
        />
      </mesh>

      {/* Grid lines */}
      <gridHelper args={[50, 50, "#666666", "#444444"]} position={[0, 0.01, 0]} />
    </RigidBody>
  )
}
