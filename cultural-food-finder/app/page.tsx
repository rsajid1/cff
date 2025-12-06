"use client"

import { useState } from "react"
import { TaskHub } from "@/components/task-hub"
import { TaskWizard } from "@/components/task-wizard"
import { ResultsView } from "@/components/results-view"
import { PlaceDetail } from "@/components/place-detail"
import { MobileNav } from "@/components/mobile-nav"
import { FavoritesView } from "@/components/favorites-view"

export type TaskType = "eat-now" | "cook-home" | "explore-culture" | "student-deals" | "favorites" | null

export interface WizardState {
  diet?: string[]
  budget?: number
  spiceLevel?: string
  cuisine?: string
  browseAll?: boolean
}

export interface Place {
  id: string
  name: string
  image: string
  cuisine: string
  distance: string
  price: string
  badges: string[]
  rating: number
  description: string
  whyRecommended: string
  authenticity: number
  address: string
  hours: string
  phone: string
  story: string
  menuHighlights: string[]
  dietaryOptions?: string[]
  spiceLevel?: string
}

export default function Home() {
  const [currentTask, setCurrentTask] = useState<TaskType>(null)
  const [wizardState, setWizardState] = useState<WizardState>({})
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null)

  const handleTaskSelect = (task: TaskType) => {
    setCurrentTask(task)
    setWizardState({})
    setSelectedPlace(null)
  }

  const handleWizardComplete = (state: WizardState) => {
    setWizardState(state)
  }

  const handlePlaceSelect = (place: Place) => {
    setSelectedPlace(place)
  }

  const handleBack = () => {
    if (selectedPlace) {
      setSelectedPlace(null)
    } else if (wizardState.diet || wizardState.cuisine || wizardState.browseAll) {
      setWizardState({})
    } else {
      setCurrentTask(null)
    }
  }

  return (
    <>
      <main className="min-h-screen pb-20">
        {!currentTask && <TaskHub onTaskSelect={handleTaskSelect} />}

        {currentTask === "favorites" && !selectedPlace && (
          <FavoritesView onPlaceSelect={handlePlaceSelect} onBack={handleBack} />
        )}

        {currentTask &&
          currentTask !== "favorites" &&
          !wizardState.diet &&
          !wizardState.cuisine &&
          !wizardState.browseAll && (
            <TaskWizard task={currentTask} onComplete={handleWizardComplete} onBack={handleBack} />
          )}

        {currentTask &&
          currentTask !== "favorites" &&
          (wizardState.diet || wizardState.cuisine || wizardState.browseAll) &&
          !selectedPlace && (
            <ResultsView
              task={currentTask}
              wizardState={wizardState}
              onPlaceSelect={handlePlaceSelect}
              onBack={handleBack}
            />
          )}

        {selectedPlace && <PlaceDetail place={selectedPlace} onBack={handleBack} />}
      </main>

      <MobileNav currentTask={currentTask} onTaskSelect={handleTaskSelect} />
    </>
  )
}
