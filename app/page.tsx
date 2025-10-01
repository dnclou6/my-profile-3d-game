"use client"

import { Canvas } from "@react-three/fiber"
import { Experience } from "@/components/experience"
import { Loader } from "@/components/loader"
import { Suspense } from "react"
import { Instructions } from "@/components/instructions"

export default function Home() {
  return (
    <main className="w-full h-screen relative overflow-hidden">
      <Suspense fallback={<Loader />}>
        <Canvas
          shadows
          camera={{
            position: [0, 15, 15],
            fov: 50,
          }}
        >
          <Experience />
        </Canvas>
      </Suspense>
      <Instructions />
    </main>
  )
}
