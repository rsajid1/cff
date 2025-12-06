"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Place } from "@/app/page"
import { PlaceCard } from "@/components/place-card"
import { getFavorites } from "@/lib/favorites"

interface FavoritesViewProps {
  onPlaceSelect: (place: Place) => void
  onBack: () => void
}

export function FavoritesView({ onPlaceSelect, onBack }: FavoritesViewProps) {
  const [favorites, setFavorites] = useState<Place[]>([])
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    setFavorites(getFavorites())
  }, [refreshKey])

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        setRefreshKey((prev) => prev + 1)
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange)
  }, [])

  const handlePlaceSelect = (place: Place) => {
    onPlaceSelect(place)
    // Refresh favorites when user returns
    setTimeout(() => setRefreshKey((prev) => prev + 1), 100)
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl p-3 md:p-4">
          <div className="flex items-center gap-2 md:gap-4">
            <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full shrink-0">
              <ArrowLeft className="h-5 w-5" />
            </Button>

            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 md:h-6 md:w-6 fill-red-500 text-red-500" />
              <div>
                <h1 className="text-base md:text-xl font-bold">My Favorites</h1>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {favorites.length} {favorites.length === 1 ? "place" : "places"} saved
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-6xl p-4 md:p-8">
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 rounded-full bg-secondary p-6">
              <Heart className="h-16 w-16 text-muted-foreground" />
            </div>
            <h2 className="mb-2 text-xl font-semibold">No favorites yet</h2>
            <p className="mb-6 max-w-md text-sm text-muted-foreground">
              Start exploring and save your favorite places by tapping the heart icon on any restaurant or grocery store
            </p>
            <Button onClick={onBack} variant="default">
              Start Exploring
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {favorites.map((place) => (
              <PlaceCard key={place.id} place={place} onClick={() => handlePlaceSelect(place)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
