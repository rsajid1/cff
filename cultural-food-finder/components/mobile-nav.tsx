"use client"

import { UtensilsCrossed, ShoppingBasket, Home, Tag, Heart } from "lucide-react"
import type { TaskType } from "@/app/page"

interface MobileNavProps {
  currentTask: TaskType
  onTaskSelect: (task: TaskType) => void
}

const navItems = [
  {
    id: "eat-now" as TaskType,
    title: "Eat Now",
    icon: UtensilsCrossed,
  },
  {
    id: "cook-home" as TaskType,
    title: "Cook",
    icon: ShoppingBasket,
  },
  {
    id: null as TaskType,
    title: "Home",
    icon: Home,
  },
  {
    id: "student-deals" as TaskType,
    title: "Deals",
    icon: Tag,
  },
  {
    id: "favorites" as TaskType,
    title: "Favorites",
    icon: Heart,
  },
]

export function MobileNav({ currentTask, onTaskSelect }: MobileNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="grid grid-cols-5 gap-1 px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentTask === item.id

          return (
            <button
              key={item.title}
              onClick={() => onTaskSelect(item.id)}
              className={`flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? "fill-current" : ""}`} />
              <span className="text-xs font-medium">{item.title}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
