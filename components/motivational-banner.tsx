"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"

const motivationalQuotes = [
  "A penny saved is a penny earned. - Benjamin Franklin",
  "It's not how much money you make, but how much money you keep. - Robert Kiyosaki",
  "The habit of saving is itself an education. - T.T. Munger",
  "Don't save what is left after spending, but spend what is left after saving. - Warren Buffett",
  "Small amounts saved daily add up to huge investments over time. - Unknown",
  "The real measure of your wealth is how much you'd be worth if you lost all your money. - Anonymous",
  "Every rupee counts towards your financial freedom!",
  "Track today, prosper tomorrow!",
]

export function MotivationalBanner() {
  const [currentQuote, setCurrentQuote] = useState("")

  useEffect(() => {
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]
    setCurrentQuote(randomQuote)
  }, [])

  return (
    <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
      <CardContent className="py-6">
        <div className="text-center">
          <div className="text-2xl mb-2">💡</div>
          <p className="text-lg font-medium text-blue-800 italic text-balance">"{currentQuote}"</p>
        </div>
      </CardContent>
    </Card>
  )
}
