"use client"

import { MapPin } from "lucide-react"
import type { Place } from "@/app/page"
import { Button } from "@/components/ui/button"

interface SimpleMapProps {
  places: Place[]
  onPlaceSelect: (place: Place) => void
}

// Mock coordinates for positioning (0-100 grid system)
const placePositions: Record<string, { x: number; y: number }> = {
  "1": { x: 45, y: 40 }, // Taj Mahal Restaurant
  "2": { x: 60, y: 55 }, // Green Garden
  "3": { x: 35, y: 60 }, // Golden Dragon
}

export function SimpleMap({ places, onPlaceSelect }: SimpleMapProps) {
  return (
    <div className="h-[calc(100vh-200px)] w-full rounded-2xl overflow-hidden border bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 relative">
      {/* Grid lines to simulate map streets */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
          {Array.from({ length: 64 }).map((_, i) => (
            <div key={i} className="border border-gray-300 dark:border-gray-700" />
          ))}
        </div>
      </div>

      {/* Map markers */}
      {places.map((place) => {
        const position = placePositions[place.id] || { x: 50, y: 50 }
        return (
          <div
            key={place.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10"
            style={{ left: `${position.x}%`, top: `${position.y}%` }}
            onClick={() => onPlaceSelect(place)}
          >
            {/* Marker pin */}
            <div className="relative flex flex-col items-center">
              <div className="bg-primary text-primary-foreground rounded-full p-2 shadow-lg group-hover:scale-110 transition-transform">
                <MapPin className="h-6 w-6" fill="currentColor" />
              </div>

              {/* Popup on hover */}
              <div className="absolute top-full mt-2 bg-card border shadow-xl rounded-lg p-3 min-w-[200px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
                <div className="relative">
                  <img
                    src={place.image || "/placeholder.svg"}
                    alt={place.name}
                    className="w-full h-24 object-cover rounded-lg mb-2"
                  />
                  <h3 className="font-bold text-sm mb-1">{place.name}</h3>
                  <p className="text-xs text-muted-foreground mb-2">{place.cuisine}</p>
                  <div className="flex items-center gap-2 text-xs mb-2">
                    <span className="font-semibold">{place.rating}</span>
                    <span className="text-muted-foreground">• {place.distance}</span>
                    <span className="text-muted-foreground">• {place.price}</span>
                  </div>
                  <Button size="sm" className="w-full text-xs" onClick={() => onPlaceSelect(place)}>
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {/* Map legend */}
      <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg">
        <h4 className="font-semibold text-sm mb-2">Map View</h4>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" fill="currentColor" />
          <span>Click markers for details</span>
        </div>
        <p className="text-xs text-muted-foreground mt-1">Showing {places.length} places nearby</p>
      </div>
    </div>
  )
}
