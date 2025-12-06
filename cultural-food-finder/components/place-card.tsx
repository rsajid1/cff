"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Star, MapPin, Heart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Place } from "@/app/page"
import { toggleFavorite, isFavorite } from "@/lib/favorites"

interface PlaceCardProps {
  place: Place
  onClick: () => void
}

export function PlaceCard({ place, onClick }: PlaceCardProps) {
  const [isFav, setIsFav] = useState(false)

  useEffect(() => {
    setIsFav(isFavorite(place.id))
  }, [place.id])

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    const newState = toggleFavorite(place)
    setIsFav(newState)
  }

  return (
    <div
      className="group cursor-pointer overflow-hidden rounded-2xl border bg-card transition-all hover:scale-[1.02] hover:shadow-xl"
      onClick={onClick}
    >
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:gap-4 md:p-6">
        {/* Image */}
        <div className="relative h-40 w-full overflow-hidden rounded-xl sm:h-32 sm:w-48 shrink-0">
          <img
            src={place.image || "/placeholder.svg"}
            alt={place.name}
            className="h-full w-full object-cover transition-transform group-hover:scale-110"
          />
          <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-1 text-sm font-semibold text-white">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            {place.rating}
          </div>
          <button
            onClick={handleFavoriteClick}
            className="absolute top-2 left-2 rounded-full bg-white/90 p-2 backdrop-blur-sm transition-transform hover:scale-110 active:scale-95"
          >
            <Heart className={`h-5 w-5 transition-colors ${isFav ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="mb-2 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-card-foreground md:text-xl">{place.name}</h3>
                <p className="text-sm text-muted-foreground">{place.cuisine}</p>
              </div>
              <div className="text-right shrink-0">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {place.distance}
                </div>
                <div className="mt-1 text-sm font-medium">{place.price}</div>
              </div>
            </div>

            <p className="mb-3 text-sm text-muted-foreground">{place.description}</p>

            {/* Badges */}
            <div className="mb-3 flex flex-wrap gap-2">
              {place.badges.map((badge) => (
                <Badge key={badge} variant="secondary" className="text-xs">
                  {badge}
                </Badge>
              ))}
            </div>

            {/* Why Recommended */}
            <div className="rounded-lg bg-accent/20 p-2.5 md:p-3">
              <p className="text-sm">
                <span className="font-semibold text-accent-foreground">Why recommended: </span>
                <span className="text-muted-foreground">{place.whyRecommended}</span>
              </p>
            </div>
          </div>

          <div className="mt-3 flex gap-2 md:mt-4">
            <Button size="sm" className="flex-1" onClick={onClick}>
              View Details
            </Button>
            <Button size="sm" variant="outline">
              Directions
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
