"use client"

import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangleIcon } from "lucide-react"

interface LimitWarningProps {
  todayTotal: number
  dailyLimit: number
}

export function LimitWarning({ todayTotal, dailyLimit }: LimitWarningProps) {
  if (dailyLimit <= 0 || todayTotal <= dailyLimit) {
    return null
  }

  const overAmount = todayTotal - dailyLimit

  return (
    <Card className="border-red-500 bg-red-50 border-2">
      <CardContent className="pt-4">
        <div className="flex items-center space-x-3">
          <AlertTriangleIcon className="w-6 h-6 text-red-600 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-red-800">Daily Limit Exceeded!</h3>
            <p className="text-sm text-red-700">
              You've spent ₹{overAmount.toFixed(2)} more than your daily limit of ₹{dailyLimit.toFixed(2)}.
            </p>
            <p className="text-xs text-red-600 mt-1">Consider reviewing your expenses to stay within budget.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
