"use client"

import type { Place } from "@/app/page"

const FAVORITES_KEY = "cultural-food-finder-favorites"

export function getFavorites(): Place[] {
  if (typeof window === "undefined") return []

  try {
    const stored = localStorage.getItem(FAVORITES_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error("[v0] Error loading favorites:", error)
    return []
  }
}

export function saveFavorites(favorites: Place[]): void {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  } catch (error) {
    console.error("[v0] Error saving favorites:", error)
  }
}

export function addToFavorites(place: Place): void {
  const favorites = getFavorites()
  if (!favorites.some((fav) => fav.id === place.id)) {
    favorites.push(place)
    saveFavorites(favorites)
  }
}

export function removeFromFavorites(placeId: string): void {
  const favorites = getFavorites()
  const filtered = favorites.filter((fav) => fav.id !== placeId)
  saveFavorites(filtered)
}

export function isFavorite(placeId: string): boolean {
  const favorites = getFavorites()
  return favorites.some((fav) => fav.id === placeId)
}

export function toggleFavorite(place: Place): boolean {
  if (isFavorite(place.id)) {
    removeFromFavorites(place.id)
    return false
  } else {
    addToFavorites(place)
    return true
  }
}
