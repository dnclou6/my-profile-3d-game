"use client"

export function Loader() {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-200">
      <div className="text-center space-y-4">
        <div className="relative w-32 h-32 mx-auto">
          <div className="absolute inset-0 border-4 border-white/30 rounded-lg animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-white font-bold text-xl italic transform -rotate-12">LOADING...</p>
          </div>
        </div>
        <p className="text-white text-lg font-semibold">Starting your journey...</p>
      </div>
    </div>
  )
}
