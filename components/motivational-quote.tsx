"use client"

import { Card, CardContent } from "@/components/ui/card"
import { QuoteIcon } from "lucide-react"
import { useEffect, useState } from "react"

const motivationalQuotes = [
  "Every rupee saved is a rupee earned towards your dreams.",
  "Small expenses add up to big regrets. Choose wisely.",
  "Your future self will thank you for today's smart spending.",
  "Track today, prosper tomorrow.",
  "Mindful spending leads to financial freedom.",
  "Every expense is a choice. Make it count.",
  "Save more, worry less.",
  "Financial discipline today creates opportunities tomorrow.",
  "Your wallet reflects your priorities.",
  "Spend on needs, save for dreams.",
]

export function MotivationalQuote() {
  const [currentQuote, setCurrentQuote] = useState("")

  useEffect(() => {
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]
    setCurrentQuote(randomQuote)
  }, [])

  const isSpecialQuote = currentQuote === "Track today, prosper tomorrow."

  return (
    <Card
      className={
        isSpecialQuote
          ? "relative overflow-hidden border-blue-800"
          : "bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200"
      }
    >
      {isSpecialQuote && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/dark-blue-ocean-waves.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-blue-900/40" />
        </div>
      )}

      <CardContent className="pt-4 relative z-10">
        <div className="flex items-start space-x-3">
          <QuoteIcon
            className={
              isSpecialQuote ? "w-5 h-5 text-blue-200 mt-1 flex-shrink-0" : "w-5 h-5 text-blue-600 mt-1 flex-shrink-0"
            }
          />
          <p
            className={
              isSpecialQuote
                ? "text-sm text-white font-medium italic leading-relaxed drop-shadow-lg"
                : "text-sm text-blue-800 font-medium italic leading-relaxed"
            }
          >
            {currentQuote}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
