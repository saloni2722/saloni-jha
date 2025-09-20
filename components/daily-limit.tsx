"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TargetIcon, EditIcon, CheckIcon, XIcon } from "lucide-react"

interface DailyLimitProps {
  todayTotal: number
}

export function DailyLimit({ todayTotal }: DailyLimitProps) {
  const [dailyLimit, setDailyLimit] = useState<number>(0)
  const [isEditing, setIsEditing] = useState(false)
  const [tempLimit, setTempLimit] = useState("")

  // Load daily limit from localStorage
  useEffect(() => {
    const savedLimit = localStorage.getItem("dailyLimit")
    if (savedLimit) {
      setDailyLimit(Number.parseFloat(savedLimit))
    }
  }, [])

  // Save daily limit to localStorage
  useEffect(() => {
    if (dailyLimit > 0) {
      localStorage.setItem("dailyLimit", dailyLimit.toString())
    }
  }, [dailyLimit])

  const handleSaveLimit = () => {
    const newLimit = Number.parseFloat(tempLimit)
    if (newLimit > 0) {
      setDailyLimit(newLimit)
      setIsEditing(false)
      setTempLimit("")
    }
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setTempLimit("")
  }

  const isOverLimit = dailyLimit > 0 && todayTotal > dailyLimit
  const remainingAmount = dailyLimit - todayTotal
  const progressPercentage = dailyLimit > 0 ? Math.min((todayTotal / dailyLimit) * 100, 100) : 0

  return (
    <Card className={`${isOverLimit ? "border-red-500 bg-red-50" : "bg-card"}`}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center justify-between">
          <div className="flex items-center">
            <TargetIcon className="w-4 h-4 mr-2" />
            Daily Limit
          </div>
          {!isEditing && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsEditing(true)
                setTempLimit(dailyLimit.toString())
              }}
            >
              <EditIcon className="w-3 h-3" />
            </Button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-3">
            <div>
              <Label htmlFor="limit-input">Set Daily Limit (₹)</Label>
              <Input
                id="limit-input"
                type="number"
                value={tempLimit}
                onChange={(e) => setTempLimit(e.target.value)}
                placeholder="Enter daily limit"
                className="mt-1"
              />
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={handleSaveLimit}>
                <CheckIcon className="w-3 h-3 mr-1" />
                Save
              </Button>
              <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                <XIcon className="w-3 h-3 mr-1" />
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {dailyLimit > 0 ? (
              <>
                <div className="text-2xl font-bold">₹{dailyLimit.toFixed(2)}</div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Spent: ₹{todayTotal.toFixed(2)}</span>
                    <span className={remainingAmount >= 0 ? "text-green-600" : "text-red-600"}>
                      {remainingAmount >= 0
                        ? `₹${remainingAmount.toFixed(2)} left`
                        : `₹${Math.abs(remainingAmount).toFixed(2)} over`}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isOverLimit ? "bg-red-500" : "bg-blue-500"
                      }`}
                      style={{ width: `${progressPercentage}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {progressPercentage.toFixed(1)}% of daily limit used
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center text-muted-foreground">
                <p className="text-sm mb-2">No daily limit set</p>
                <Button size="sm" onClick={() => setIsEditing(true)}>
                  Set Limit
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
