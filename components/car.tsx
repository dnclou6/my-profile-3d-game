"use client"

import { useRef, useState } from "react"
import { useFrame } from "@react-three/fiber"
import { RigidBody, type RapierRigidBody } from "@react-three/rapier"
import * as THREE from "three"
import { useKeyboardControls } from "./keyboard-controls"

export function Car() {
  const carRef = useRef<RapierRigidBody>(null)
  const yawRef = useRef(0)
  const [smoothedCameraPosition] = useState(() => new THREE.Vector3(0, 15, 15))
  const [smoothedCameraTarget] = useState(() => new THREE.Vector3())

  const { forward, backward, left, right } = useKeyboardControls()

  useFrame((state, delta) => {
    if (!carRef.current) return

    // Tuning parameters for a simple car-like model
    const MAX_FORWARD_SPEED = 25 // m/s
    const MAX_REVERSE_SPEED = 15
    const ENGINE_ACCELERATION = 35 // m/s^2 (nhạy hơn)
    const BRAKE_DECELERATION = 60 // m/s^2 (phanh gắt hơn)
    const DRAG_COEFFICIENT = 0.4 // quadratic air drag
    const ROLLING_RESISTANCE = 2.0 // linear ground resistance
    const MAX_STEER_RATE = 3.5 // rad/s (nhạy lái hơn)
    const MIN_STEER_FACTOR = 0.6 // cho phép quay rõ ngay cả khi chậm

    // Track yaw manually to avoid Euler wrap issues and allow infinite rotation
    let yaw = yawRef.current

    // Forward direction from yaw
    const forwardDir = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw))

    // Current velocity
    const linvel = carRef.current.linvel()
    const velocity = new THREE.Vector3(linvel.x, linvel.y, linvel.z)
    // Preserve current vertical velocity; Y movement will be disabled at the rigid body level
    const verticalVelocityY = velocity.y
    const horizontalVelocity = new THREE.Vector3(velocity.x, 0, velocity.z)

    // Signed speed along the car's forward
    const speedAlongForward = horizontalVelocity.dot(forwardDir)

    // Input throttle/brake
    let targetAccel = 0
    if (forward) {
      // Accelerate forwards
      targetAccel += ENGINE_ACCELERATION
    }
    if (backward) {
      // If moving forward, treat as braking; otherwise reverse
      if (speedAlongForward > 0.5) {
        targetAccel -= BRAKE_DECELERATION
      } else {
        targetAccel -= ENGINE_ACCELERATION
      }
    }

    // Passive resistances
    const drag = -DRAG_COEFFICIENT * speedAlongForward * Math.abs(speedAlongForward)
    const rolling = -ROLLING_RESISTANCE * speedAlongForward

    // Integrate speed along forward axis
    let newSpeed = speedAlongForward + (targetAccel + drag + rolling) * delta

    // Clamp speeds
    newSpeed = Math.min(Math.max(newSpeed, -MAX_REVERSE_SPEED), MAX_FORWARD_SPEED)

    // Speed-dependent steering (no steering impact at standstill)
    const speedNorm = Math.min(Math.abs(newSpeed) / MAX_FORWARD_SPEED, 1)
    const steerIntensity = MIN_STEER_FACTOR + (1 - MIN_STEER_FACTOR) * speedNorm
    const steerInput = (left ? 1 : 0) - (right ? 1 : 0)
    const steerRate = MAX_STEER_RATE * steerIntensity
    yaw += steerInput * steerRate * delta

    // Update rotation (lock to yaw only)
    const newRotation = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, 0))
    carRef.current.setRotation(newRotation, true)
    yawRef.current = yaw

    // Recompute forward with updated yaw and apply new horizontal velocity
    const newForward = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw))
    const newHorizontalVel = newForward.multiplyScalar(newSpeed)
    carRef.current.setLinvel({ x: newHorizontalVel.x, y: verticalVelocityY, z: newHorizontalVel.z }, true)

    // Idle deadzone to avoid creeping when no keys are pressed
    if (!forward && !backward) {
      const EPS = 0.2
      const coastDamping = 6
      const speedSign = Math.sign(newSpeed)
      const damped = Math.max(0, Math.abs(newSpeed) - coastDamping * delta) * speedSign
      newSpeed = Math.abs(newSpeed) < EPS ? 0 : damped
      const velAfterDamp = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(newSpeed)
      carRef.current.setLinvel({ x: velAfterDamp.x, y: verticalVelocityY, z: velAfterDamp.z }, true)
    }

    // Camera: follow behind the car based on heading
    const carPosition = carRef.current.translation()
    const camOffsetBack = 8
    const camHeight = 5
    const cameraPosition = new THREE.Vector3(
      carPosition.x - Math.sin(yaw) * camOffsetBack,
      carPosition.y + camHeight,
      carPosition.z - Math.cos(yaw) * camOffsetBack,
    )

    const cameraTarget = new THREE.Vector3(
      carPosition.x + Math.sin(yaw) * 2,
      carPosition.y + 1,
      carPosition.z + Math.cos(yaw) * 2,
    )

    smoothedCameraPosition.lerp(cameraPosition, 5 * delta)
    smoothedCameraTarget.lerp(cameraTarget, 5 * delta)

    state.camera.position.copy(smoothedCameraPosition)
    state.camera.lookAt(smoothedCameraTarget)
  })

  return (
    <RigidBody
      ref={carRef}
      colliders="cuboid"
      restitution={0.1}
      friction={1.5}
      linearDamping={0.2}
      angularDamping={0.8}
      position={[0, 2, 0]}
      mass={10}
      enabledTranslations={[true, false, true]} // allow X/Z, lock Y
      enabledRotations={[false, true, false]} // lock roll/pitch, allow yaw 360°
    >
      <group>
        <mesh castShadow position={[0, -0.5, 0]}>
          <boxGeometry args={[1.5, 0.6, 2.5]} />
          <meshStandardMaterial color="#ff6b35" />
        </mesh>

        {/* Car Roof */}
        <mesh castShadow position={[0, 0, -0.2]}>
          <boxGeometry args={[1.2, 0.6, 1.5]} />
          <meshStandardMaterial color="#ff8c61" />
        </mesh>

        {/* Wheels */}
        <mesh castShadow position={[-0.7, -0.8, 0.8]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh castShadow position={[0.7, -0.8, 0.8]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh castShadow position={[-0.7, -0.8, -0.8]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh castShadow position={[0.7, -0.8, -0.8]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>

        {/* Headlights */}
        <mesh position={[-0.4, -0.3, 1.3]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={2} />
        </mesh>
        <mesh position={[0.4, -0.3, 1.3]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={2} />
        </mesh>
      </group>
    </RigidBody>
  )
}
