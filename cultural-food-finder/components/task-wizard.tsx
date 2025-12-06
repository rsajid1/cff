"use client"

import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import type { TaskType, WizardState } from "@/app/page"

interface TaskWizardProps {
  task: TaskType
  onComplete: (state: WizardState) => void
  onBack: () => void
}

const dietOptions = [
  { id: "halal", label: "Halal" },
  { id: "vegetarian", label: "Vegetarian" },
  { id: "vegan", label: "Vegan" },
  { id: "gluten-free", label: "Gluten-Free" },
  { id: "kosher", label: "Kosher" },
  { id: "nut-free", label: "Nut-Free" },
]

const spiceLevels = [
  { id: "none", label: "No Spice", emoji: "😊" },
  { id: "mild", label: "Mild", emoji: "🌶️" },
  { id: "medium", label: "Medium", emoji: "🌶️🌶️" },
  { id: "hot", label: "Hot", emoji: "🌶️🌶️🌶️" },
  { id: "extra-hot", label: "Extra Hot", emoji: "🔥" },
]

const cuisines = [
  { id: "indian", label: "Indian", emoji: "🇮🇳" },
  { id: "chinese", label: "Chinese", emoji: "🇨🇳" },
  { id: "thai", label: "Thai", emoji: "🇹🇭" },
  { id: "mexican", label: "Mexican", emoji: "🇲🇽" },
  { id: "italian", label: "Italian", emoji: "🇮🇹" },
  { id: "japanese", label: "Japanese", emoji: "🇯🇵" },
  { id: "middle-eastern", label: "Middle Eastern", emoji: "🌍" },
  { id: "korean", label: "Korean", emoji: "🇰🇷" },
  { id: "vietnamese", label: "Vietnamese", emoji: "🇻🇳" },
]

export function TaskWizard({ task, onComplete, onBack }: TaskWizardProps) {
  const [selectedDiets, setSelectedDiets] = useState<string[]>([])
  const [budget, setBudget] = useState([25])
  const [spiceLevel, setSpiceLevel] = useState<string>("")
  const [cuisine, setCuisine] = useState<string>("")

  const isExploreTask = task === "explore-culture"

  const toggleDiet = (dietId: string) => {
    setSelectedDiets((prev) => (prev.includes(dietId) ? prev.filter((id) => id !== dietId) : [...prev, dietId]))
  }

  const handleComplete = () => {
    if (isExploreTask) {
      onComplete({ cuisine })
    } else {
      onComplete({ diet: selectedDiets, budget: budget[0], spiceLevel })
    }
  }

  const canProceed = true

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background p-4 md:p-8 pb-24">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <Button variant="outline" onClick={() => onComplete({ browseAll: true })} className="text-sm">
            Skip & Browse All
          </Button>
        </div>

        {/* Content */}
        <div className="rounded-3xl bg-card p-6 shadow-xl md:p-10">
          {isExploreTask ? (
            /* Explore by Culture */
            <div>
              <h2 className="mb-3 text-2xl md:text-3xl font-bold text-card-foreground text-balance">
                Which culture would you like to explore?
              </h2>
              <p className="mb-8 text-muted-foreground">
                Select a cuisine to discover authentic restaurants and cultural food experiences
              </p>

              <div className="grid gap-3 grid-cols-2 sm:grid-cols-3">
                {cuisines.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCuisine(item.id)}
                    className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all hover:scale-105 ${
                      cuisine === item.id
                        ? "border-primary bg-primary/10"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    <span className="text-3xl">{item.emoji}</span>
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Combined all preferences into a single page */
            <div className="space-y-10">
              {/* Diet Selection */}
              <div>
                <h2 className="mb-3 text-2xl md:text-3xl font-bold text-card-foreground text-balance">
                  What are your dietary preferences?
                </h2>
                <p className="mb-6 text-sm md:text-base text-muted-foreground">
                  Select all that apply, or skip to browse all options
                </p>

                <div className="grid gap-3 grid-cols-2 sm:grid-cols-3">
                  {dietOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => toggleDiet(option.id)}
                      className={`flex items-center gap-3 rounded-xl border-2 p-3 md:p-4 text-left transition-all hover:scale-105 ${
                        selectedDiets.includes(option.id)
                          ? "border-primary bg-primary/10"
                          : "border-border bg-background hover:border-primary/50"
                      }`}
                    >
                      <span className="font-medium text-sm break-words">{option.label}</span>
                    </button>
                  ))}
                </div>

                {selectedDiets.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-sm text-muted-foreground">Selected:</span>
                    {selectedDiets.map((id) => {
                      const option = dietOptions.find((o) => o.id === id)
                      return (
                        <Badge key={id} variant="secondary">
                          {option?.label}
                        </Badge>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Budget Slider */}
              <div>
                <label className="mb-3 block text-lg md:text-xl font-semibold">Budget per meal (optional)</label>
                <div className="mb-3 text-2xl md:text-3xl font-bold text-primary">${budget[0]}</div>
                <Slider value={budget} onValueChange={setBudget} min={5} max={50} step={5} className="mb-2" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>$5</span>
                  <span>$50</span>
                </div>
              </div>

              {/* Spice Level */}
              <div>
                <label className="mb-3 block text-lg md:text-xl font-semibold">Spice level preference (optional)</label>
                <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
                  {spiceLevels.map((level) => (
                    <button
                      key={level.id}
                      onClick={() => setSpiceLevel(level.id)}
                      className={`rounded-xl border-2 p-3 md:p-4 text-center transition-all hover:scale-105 ${
                        spiceLevel === level.id
                          ? "border-primary bg-primary/10"
                          : "border-border bg-background hover:border-primary/50"
                      }`}
                    >
                      <div className="mb-2 text-2xl">{level.emoji}</div>
                      <div className="text-xs md:text-sm font-medium">{level.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Action Button */}
          <Button onClick={handleComplete} disabled={!canProceed} size="lg" className="mt-8 w-full text-lg">
            {selectedDiets.length > 0 || cuisine ? "Find Matches" : "Browse All Places"}
          </Button>
        </div>
      </div>
    </div>
  )
}
