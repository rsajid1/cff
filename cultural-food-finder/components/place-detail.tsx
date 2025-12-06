"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, MapPin, Clock, Phone, Star, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Place } from "@/app/page"
import { toggleFavorite, isFavorite } from "@/lib/favorites"

interface PlaceDetailProps {
  place: Place
  onBack: () => void
}

export function PlaceDetail({ place, onBack }: PlaceDetailProps) {
  const [isFav, setIsFav] = useState(false)

  useEffect(() => {
    setIsFav(isFavorite(place.id))
  }, [place.id])

  const handleFavoriteClick = () => {
    const newState = toggleFavorite(place)
    setIsFav(newState)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Image */}
      <div className="relative h-64 md:h-96">
        <img src={place.image || "/placeholder.svg"} alt={place.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Back Button */}
        <Button
          variant="secondary"
          size="icon"
          onClick={onBack}
          className="absolute top-4 left-4 rounded-full shadow-lg"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <Button
          variant="secondary"
          size="icon"
          onClick={handleFavoriteClick}
          className="absolute top-4 right-4 rounded-full shadow-lg"
        >
          <Heart className={`h-5 w-5 transition-colors ${isFav ? "fill-red-500 text-red-500" : ""}`} />
        </Button>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-4xl p-6 md:p-8">
        {/* Header Info */}
        <div className="mb-8">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h1 className="mb-2 text-3xl font-bold text-balance md:text-4xl">{place.name}</h1>
              <p className="text-lg text-muted-foreground">{place.cuisine} Cuisine</p>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-primary/10 px-4 py-2">
              <Star className="h-5 w-5 fill-primary text-primary" />
              <span className="text-xl font-bold">{place.rating}</span>
            </div>
          </div>

          {/* Badges */}
          <div className="mb-6 flex flex-wrap gap-2">
            {place.badges.map((badge) => (
              <Badge key={badge} variant="secondary" className="px-3 py-1">
                {badge}
              </Badge>
            ))}
            <Badge variant="outline" className="px-3 py-1">
              {place.authenticity}% Authentic
            </Badge>
          </div>

          {/* Quick Info */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-lg bg-card p-4">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <div className="text-sm text-muted-foreground">Distance</div>
                <div className="font-semibold">{place.distance}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-card p-4">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <div className="text-sm text-muted-foreground">Hours</div>
                <div className="font-semibold">Open Now</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-card p-4">
              <Phone className="h-5 w-5 text-primary" />
              <div>
                <div className="text-sm text-muted-foreground">Contact</div>
                <div className="font-semibold">Call</div>
              </div>
            </div>
          </div>
        </div>

        {/* Cultural Story */}
        <div className="mb-8 rounded-2xl bg-card p-6">
          <h2 className="mb-4 text-2xl font-bold">Cultural Story</h2>
          <p className="leading-relaxed text-muted-foreground">{place.story}</p>
        </div>

        {/* Menu Highlights */}
        <div className="mb-8 rounded-2xl bg-card p-6">
          <h2 className="mb-4 text-2xl font-bold">Menu Highlights</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {place.menuHighlights.map((item) => (
              <div key={item} className="rounded-lg border bg-background p-4 font-medium">
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Location Details */}
        <div className="mb-8 rounded-2xl bg-card p-6">
          <h2 className="mb-4 text-2xl font-bold">Location & Hours</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-primary" />
              <div>
                <div className="font-semibold">Address</div>
                <div className="text-muted-foreground">{place.address}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 text-primary" />
              <div>
                <div className="font-semibold">Hours</div>
                <div className="text-muted-foreground">{place.hours}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-1 h-5 w-5 text-primary" />
              <div>
                <div className="font-semibold">Phone</div>
                <div className="text-muted-foreground">{place.phone}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button size="lg" className="flex-1">
            Get Directions
          </Button>
          <Button size="lg" variant="outline" className="flex-1 bg-transparent">
            Call Now
          </Button>
        </div>
      </div>
    </div>
  )
}
