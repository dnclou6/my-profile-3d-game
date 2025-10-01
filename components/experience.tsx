"use client"

import { OrbitControls, Environment, ContactShadows } from "@react-three/drei"
import { Physics } from "@react-three/rapier"
import { Car } from "./car"
import { Ground } from "./ground"
import { ContentBoxes } from "./content-boxes"
import { useRef } from "react"
import type * as THREE from "three"

export function Experience() {
  const lightRef = useRef<THREE.DirectionalLight>(null)

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight
        ref={lightRef}
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />

      {/* Environment */}
      <Environment preset="sunset" />

      <Physics gravity={[0, -9.81, 0]}>
        {/* Ground */}
        <Ground />

        {/* Content Boxes */}
        <ContentBoxes />

        {/* Car */}
        <Car />
      </Physics>

      {/* Contact Shadows for better depth perception */}
      <ContactShadows position={[0, 0, 0]} opacity={0.4} scale={50} blur={1} far={10} />

      {/* Camera Controls - locked to top-down view */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        enableRotate={true}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 3}
        minDistance={10}
        maxDistance={30}
      />
    </>
  )
}
