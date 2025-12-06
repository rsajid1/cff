"use client"

import { UtensilsCrossed, ShoppingBasket, Tag, Heart, Compass } from "lucide-react"
import type { TaskType } from "@/app/page"

interface TaskHubProps {
  onTaskSelect: (task: TaskType) => void
}

const tasks = [
  {
    id: "eat-now" as TaskType,
    title: "Eat Now",
    subtitle: "Quick meals nearby",
    description: "≤1 km from you",
    icon: UtensilsCrossed,
    gradient: "from-orange-500 to-red-500",
  },
  {
    id: "cook-home" as TaskType,
    title: "Cook at Home",
    subtitle: "Find groceries",
    description: "Authentic ingredients",
    icon: ShoppingBasket,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    id: "explore-culture" as TaskType,
    title: "Browse All",
    subtitle: "Discover cuisines",
    description: "Explore by culture",
    icon: Compass,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: "student-deals" as TaskType,
    title: "Student Deals",
    subtitle: "Budget-friendly",
    description: "Under $15 options",
    icon: Tag,
    gradient: "from-purple-500 to-pink-500",
  },
]

export function TaskHub({ onTaskSelect }: TaskHubProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background p-3 pt-6 md:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6 text-center md:mb-12">
          <h1 className="mb-2 text-2xl font-bold tracking-tight md:mb-4 md:text-6xl">Cultural Food Finder</h1>
          <p className="text-sm text-muted-foreground md:text-xl">What would you like to do today?</p>
        </div>

        {/* Task Grid */}
        <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-3">
          {tasks.map((task) => {
            const Icon = task.icon
            return (
              <button
                key={task.id}
                onClick={() => onTaskSelect(task.id)}
                className="group relative overflow-hidden rounded-2xl bg-card p-4 text-left shadow-lg transition-all hover:scale-105 hover:shadow-2xl md:p-8"
              >
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${task.gradient} opacity-0 transition-opacity group-hover:opacity-10`}
                />

                <div className="relative">
                  <div className={`mb-2 inline-flex rounded-xl bg-gradient-to-br ${task.gradient} p-2 md:mb-4 md:p-3`}>
                    <Icon className="h-5 w-5 text-white md:h-8 md:w-8" />
                  </div>

                  <h2 className="mb-1 text-base font-bold text-card-foreground md:mb-2 md:text-2xl">{task.title}</h2>

                  <p className="mb-0.5 text-xs font-medium text-muted-foreground md:text-sm">{task.subtitle}</p>

                  <p className="text-xs text-muted-foreground md:text-sm">{task.description}</p>
                </div>
              </button>
            )
          })}

          <button
            onClick={() => onTaskSelect("favorites")}
            className="group relative overflow-hidden rounded-2xl bg-card p-4 text-left shadow-lg transition-all hover:scale-105 hover:shadow-2xl md:p-8"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500 to-red-500 opacity-0 transition-opacity group-hover:opacity-10" />

            <div className="relative">
              <div className="mb-2 inline-flex rounded-xl bg-gradient-to-br from-rose-500 to-red-500 p-2 md:mb-4 md:p-3">
                <Heart className="h-5 w-5 text-white md:h-8 md:w-8" />
              </div>

              <h2 className="mb-1 text-base font-bold text-card-foreground md:mb-2 md:text-2xl">Favorites</h2>

              <p className="mb-0.5 text-xs font-medium text-muted-foreground md:text-sm">Your saved places</p>

              <p className="text-xs text-muted-foreground md:text-sm">Quick access</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
