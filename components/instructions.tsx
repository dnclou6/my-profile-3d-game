"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Instructions() {
  return (
    <div className="absolute top-4 left-4 z-10">
      <Card className="bg-background/80 backdrop-blur">
        <CardContent className="p-4 space-y-2">
          <h2 className="font-bold text-lg">Phạm Đức Long Portfolio</h2>
          <p className="text-sm text-muted-foreground">Drive the car to explore!</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">W / ↑</Badge>
              <span className="text-sm">Forward</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">S / ↓</Badge>
              <span className="text-sm">Backward</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">A / ←</Badge>
              <span className="text-sm">Turn Left</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">D / →</Badge>
              <span className="text-sm">Turn Right</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Click Box</Badge>
              <span className="text-sm">View Details</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
