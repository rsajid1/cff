"use client"

import { useState, useMemo } from "react"
import { ArrowLeft, MapPin, List, MapIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { TaskType, WizardState, Place } from "@/app/page"
import { PlaceCard } from "@/components/place-card"
import { SimpleMap } from "@/components/simple-map"

interface ResultsViewProps {
  task: TaskType
  wizardState: WizardState
  onPlaceSelect: (place: Place) => void
  onBack: () => void
}

const mockPlaces: Place[] = [
  {
    id: "1",
    name: "Taj Mahal Restaurant",
    image: "/indian-restaurant-interior.png",
    cuisine: "Indian",
    distance: "0.4 km",
    price: "$$",
    badges: ["Halal", "Vegetarian", "Medium Spice"],
    rating: 4.8,
    description: "Authentic North Indian cuisine in the heart of the city",
    whyRecommended: "Matches your Halal and medium spice preferences",
    authenticity: 95,
    address: "123 Main Street, Toronto",
    hours: "11:00 AM - 10:00 PM",
    phone: "(416) 555-0123",
    story: "Family-owned for over 20 years, bringing recipes passed down through generations from Punjab, India.",
    menuHighlights: ["Butter Chicken", "Palak Paneer", "Biryani", "Naan"],
    dietaryOptions: ["halal", "vegetarian"],
    spiceLevel: "medium",
  },
  {
    id: "2",
    name: "Green Garden",
    image: "/vegetarian-restaurant-fresh-vegetables.jpg",
    cuisine: "Vegetarian",
    distance: "0.6 km",
    price: "$",
    badges: ["Vegan", "Gluten-Free", "No Spice"],
    rating: 4.6,
    description: "Plant-based comfort food for everyone",
    whyRecommended: "Great budget-friendly vegetarian options",
    authenticity: 88,
    address: "456 College St, Toronto",
    hours: "10:00 AM - 9:00 PM",
    phone: "(416) 555-0456",
    story:
      "Started by health-conscious students who wanted to make vegetarian food accessible and delicious for everyone.",
    menuHighlights: ["Buddha Bowl", "Veggie Burger", "Quinoa Salad", "Smoothies"],
    dietaryOptions: ["vegan", "vegetarian", "gluten-free"],
    spiceLevel: "none",
  },
  {
    id: "3",
    name: "Golden Dragon",
    image: "/chinese-dim-sum.png",
    cuisine: "Chinese",
    distance: "0.8 km",
    price: "$$",
    badges: ["Halal", "Mild Spice"],
    rating: 4.7,
    description: "Traditional Cantonese dim sum and noodles",
    whyRecommended: "Authentic Chinese cuisine with halal certification",
    authenticity: 92,
    address: "789 Dundas St W, Toronto",
    hours: "11:30 AM - 11:00 PM",
    phone: "(416) 555-0789",
    story: "Established by a Hong Kong chef bringing authentic Cantonese flavors with halal-friendly options.",
    menuHighlights: ["Dim Sum", "Hand-Pulled Noodles", "Peking Duck", "Fried Rice"],
    dietaryOptions: ["halal"],
    spiceLevel: "mild",
  },
  {
    id: "4",
    name: "Spice Route Thai",
    image: "/thai-restaurant-interior.jpg",
    cuisine: "Thai",
    distance: "1.2 km",
    price: "$$",
    badges: ["Vegan", "Gluten-Free", "Hot Spice"],
    rating: 4.9,
    description: "Fiery authentic Thai street food",
    whyRecommended: "Perfect for spice lovers seeking authentic Thai flavors",
    authenticity: 97,
    address: "234 Queen St E, Toronto",
    hours: "12:00 PM - 10:30 PM",
    phone: "(416) 555-1234",
    story: "Chef Pim brings traditional Bangkok street food recipes with customizable spice levels.",
    menuHighlights: ["Pad Thai", "Green Curry", "Tom Yum Soup", "Mango Sticky Rice"],
    dietaryOptions: ["vegan", "vegetarian", "gluten-free"],
    spiceLevel: "hot",
  },
  {
    id: "5",
    name: "La Trattoria",
    image: "/italian-restaurant-pasta.jpg",
    cuisine: "Italian",
    distance: "0.9 km",
    price: "$$$",
    badges: ["Vegetarian", "Kosher", "No Spice"],
    rating: 4.7,
    description: "Classic Italian dishes made with love",
    whyRecommended: "Kosher-certified Italian with vegetarian options",
    authenticity: 91,
    address: "567 Bloor St W, Toronto",
    hours: "5:00 PM - 11:00 PM",
    phone: "(416) 555-5678",
    story: "Third-generation Italian family bringing nonna's recipes to Toronto with kosher certification.",
    menuHighlights: ["Margherita Pizza", "Carbonara", "Tiramisu", "Fresh Pasta"],
    dietaryOptions: ["vegetarian", "kosher"],
    spiceLevel: "none",
  },
  {
    id: "6",
    name: "Seoul Kitchen",
    image: "/korean-bbq-restaurant.jpg",
    cuisine: "Korean",
    distance: "1.5 km",
    price: "$$",
    badges: ["Halal", "Gluten-Free", "Medium Spice"],
    rating: 4.8,
    description: "Modern Korean BBQ and traditional dishes",
    whyRecommended: "Halal Korean BBQ with amazing flavors",
    authenticity: 93,
    address: "890 Yonge St, Toronto",
    hours: "11:30 AM - 10:00 PM",
    phone: "(416) 555-8901",
    story: "First halal Korean BBQ in Toronto, blending authentic recipes with dietary accommodations.",
    menuHighlights: ["Bulgogi", "Bibimbap", "Kimchi Stew", "Korean Fried Chicken"],
    dietaryOptions: ["halal", "gluten-free"],
    spiceLevel: "medium",
  },
  {
    id: "7",
    name: "Taqueria Mexico",
    image: "/mexican-taco-restaurant.jpg",
    cuisine: "Mexican",
    distance: "0.7 km",
    price: "$",
    badges: ["Vegan", "Vegetarian", "Extra Hot"],
    rating: 4.5,
    description: "Authentic street tacos and burritos",
    whyRecommended: "Budget-friendly with plenty of vegan options",
    authenticity: 89,
    address: "321 College St, Toronto",
    hours: "11:00 AM - 9:00 PM",
    phone: "(416) 555-3210",
    story: "Family recipes from Oaxaca, Mexico, served fresh daily with homemade tortillas.",
    menuHighlights: ["Tacos al Pastor", "Vegan Burrito", "Guacamole", "Churros"],
    dietaryOptions: ["vegan", "vegetarian"],
    spiceLevel: "extra-hot",
  },
  {
    id: "8",
    name: "Sakura Sushi",
    image: "/japanese-sushi-restaurant.png",
    cuisine: "Japanese",
    distance: "1.0 km",
    price: "$$$",
    badges: ["Gluten-Free", "Nut-Free", "Mild Spice"],
    rating: 4.9,
    description: "Premium sushi and Japanese cuisine",
    whyRecommended: "Nut-free environment with gluten-free options",
    authenticity: 96,
    address: "654 Bay St, Toronto",
    hours: "12:00 PM - 10:00 PM",
    phone: "(416) 555-6540",
    story: "Master sushi chef with 30 years experience brings Tokyo-style omakase to Toronto.",
    menuHighlights: ["Omakase Set", "Salmon Sashimi", "Tempura", "Matcha Ice Cream"],
    dietaryOptions: ["gluten-free", "nut-free"],
    spiceLevel: "mild",
  },
  {
    id: "9",
    name: "Beirut Nights",
    image: "/middle-eastern-restaurant-mezze.jpg",
    cuisine: "Middle Eastern",
    distance: "1.3 km",
    price: "$$",
    badges: ["Halal", "Vegan", "Mild Spice"],
    rating: 4.7,
    description: "Lebanese and Middle Eastern specialties",
    whyRecommended: "100% halal with amazing vegan mezze selection",
    authenticity: 94,
    address: "432 Danforth Ave, Toronto",
    hours: "11:00 AM - 11:00 PM",
    phone: "(416) 555-4320",
    story: "Lebanese family sharing their heritage through traditional recipes and warm hospitality.",
    menuHighlights: ["Shawarma", "Falafel", "Hummus Platter", "Baklava"],
    dietaryOptions: ["halal", "vegan", "vegetarian"],
    spiceLevel: "mild",
  },
  {
    id: "10",
    name: "Pho Saigon",
    image: "/vietnamese-pho-restaurant.jpg",
    cuisine: "Vietnamese",
    distance: "0.5 km",
    price: "$",
    badges: ["Gluten-Free", "No Spice"],
    rating: 4.6,
    description: "Traditional Vietnamese pho and spring rolls",
    whyRecommended: "Close by and great for gluten-free diets",
    authenticity: 90,
    address: "789 Spadina Ave, Toronto",
    hours: "10:00 AM - 9:00 PM",
    phone: "(416) 555-7890",
    story: "Family-run restaurant serving authentic Hanoi-style pho for over 15 years.",
    menuHighlights: ["Pho Bo", "Spring Rolls", "Banh Mi", "Vietnamese Coffee"],
    dietaryOptions: ["gluten-free"],
    spiceLevel: "none",
  },
  {
    id: "11",
    name: "Curry House Mumbai",
    image: "/indian-curry-restaurant.jpg",
    cuisine: "Indian",
    distance: "1.1 km",
    price: "$$",
    badges: ["Halal", "Vegan", "Extra Hot"],
    rating: 4.8,
    description: "Mumbai street food and spicy curries",
    whyRecommended: "Extra spicy options for heat seekers",
    authenticity: 95,
    address: "876 Gerard St E, Toronto",
    hours: "11:30 AM - 10:30 PM",
    phone: "(416) 555-8760",
    story: "Bringing the bold flavors of Mumbai's street food scene with halal certification.",
    menuHighlights: ["Vindaloo", "Pav Bhaji", "Masala Dosa", "Gulab Jamun"],
    dietaryOptions: ["halal", "vegan", "vegetarian"],
    spiceLevel: "extra-hot",
  },
  {
    id: "12",
    name: "Veggie Delight",
    image: "/vegetarian-cafe-salad-bowl.jpg",
    cuisine: "Vegetarian",
    distance: "0.3 km",
    price: "$",
    badges: ["Vegan", "Gluten-Free", "Nut-Free"],
    rating: 4.5,
    description: "Fresh salads, bowls, and smoothies",
    whyRecommended: "Closest option with all allergy-friendly choices",
    authenticity: 85,
    address: "111 King St W, Toronto",
    hours: "8:00 AM - 8:00 PM",
    phone: "(416) 555-1110",
    story: "Health-focused cafe committed to allergen-free, plant-based nutrition.",
    menuHighlights: ["Power Bowl", "Green Smoothie", "Quinoa Salad", "Avocado Toast"],
    dietaryOptions: ["vegan", "vegetarian", "gluten-free", "nut-free"],
    spiceLevel: "none",
  },
]

export function ResultsView({ task, wizardState, onPlaceSelect, onBack }: ResultsViewProps) {
  const [viewMode, setViewMode] = useState<"list" | "map">("list")

  const filteredPlaces = useMemo(() => {
    let filtered = [...mockPlaces]

    if (wizardState.cuisine) {
      const cuisineMap: Record<string, string[]> = {
        indian: ["Indian"],
        chinese: ["Chinese"],
        thai: ["Thai"],
        mexican: ["Mexican"],
        italian: ["Italian"],
        japanese: ["Japanese"],
        "middle-eastern": ["Middle Eastern"],
        korean: ["Korean"],
        vietnamese: ["Vietnamese"],
      }
      const targetCuisines = cuisineMap[wizardState.cuisine] || []
      filtered = filtered.filter((place) => targetCuisines.includes(place.cuisine))
    }

    if (wizardState.diet && wizardState.diet.length > 0 && !wizardState.browseAll) {
      filtered = filtered.filter((place) => {
        return wizardState.diet!.some((diet) => place.dietaryOptions?.includes(diet))
      })
    }

    if (wizardState.spiceLevel && !wizardState.browseAll) {
      filtered = filtered.filter((place) => place.spiceLevel === wizardState.spiceLevel)
    }

    return filtered
  }, [wizardState])

  const getResultMessage = () => {
    if (wizardState.browseAll) {
      return `Browse all available places near you`
    }
    if (wizardState.diet && wizardState.diet.length > 0) {
      const dietLabels = wizardState.diet.map((d) => d.charAt(0).toUpperCase() + d.slice(1)).join(", ")
      return `Filtered by: ${dietLabels}`
    }
    if (wizardState.cuisine) {
      const cuisineLabel = wizardState.cuisine
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
      return `Showing ${cuisineLabel} restaurants`
    }
    return `Showing nearby places`
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl p-3 md:p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 md:gap-4 min-w-0">
              <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full shrink-0">
                <ArrowLeft className="h-5 w-5" />
              </Button>

              <div className="min-w-0">
                <h1 className="text-base md:text-xl font-bold truncate">
                  {filteredPlaces.length} {filteredPlaces.length === 1 ? "place" : "places"} found
                </h1>
                <p className="text-xs md:text-sm text-muted-foreground truncate">{getResultMessage()}</p>
              </div>
            </div>

            {/* View Toggle */}
            <div className="flex rounded-lg border bg-background p-1 shrink-0">
              <Button
                variant={viewMode === "list" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="gap-1 md:gap-2 px-2 md:px-3"
              >
                <List className="h-4 w-4" />
                <span className="hidden sm:inline">List</span>
              </Button>
              <Button
                variant={viewMode === "map" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setViewMode("map")}
                className="gap-1 md:gap-2 px-2 md:px-3"
              >
                <MapIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Map</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-6xl p-4 md:p-8">
        {filteredPlaces.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <MapPin className="mb-4 h-16 w-16 text-muted-foreground/50" />
            <h3 className="mb-2 text-xl font-semibold">No places found</h3>
            <p className="mb-6 text-muted-foreground">Try adjusting your filters or browse all available places</p>
            <Button onClick={onBack}>Change Filters</Button>
          </div>
        ) : viewMode === "list" ? (
          <div className="space-y-6">
            {filteredPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} onClick={() => onPlaceSelect(place)} />
            ))}
          </div>
        ) : (
          <SimpleMap places={filteredPlaces} onPlaceSelect={onPlaceSelect} />
        )}
      </div>
    </div>
  )
}
