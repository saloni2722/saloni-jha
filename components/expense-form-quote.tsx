"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Lightbulb } from "lucide-react"

const motivationalQuotes = [
  "Small expenses add up to big savings when tracked!",
  "Every rupee saved is a rupee earned.",
  "Financial discipline today leads to freedom tomorrow.",
  "Track your spending, transform your future.",
  "Mindful spending creates mindful living.",
  "Your wallet will thank you for every expense recorded.",
  "Smart tracking leads to smart spending habits.",
]

export function ExpenseFormQuote() {
  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]

  return (
    <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <Lightbulb className="h-5 w-5 text-blue-600 flex-shrink-0" />
          <p className="text-sm font-medium text-blue-800 italic">{randomQuote}</p>
        </div>
      </CardContent>
    </Card>
  )
}
