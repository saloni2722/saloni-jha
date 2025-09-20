"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Calendar, Target } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseInsightsProps {
  expenses: Expense[]
  todayTotal: number
}

export function ExpenseInsights({ expenses, todayTotal }: ExpenseInsightsProps) {
  // Calculate yesterday's total
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = yesterday.toISOString().split("T")[0]
  const yesterdayExpenses = expenses.filter((expense) => expense.date === yesterdayStr)
  const yesterdayTotal = yesterdayExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  // Calculate this week's total
  const weekStart = new Date()
  weekStart.setDate(weekStart.getDate() - weekStart.getDay())
  const weekStartStr = weekStart.toISOString().split("T")[0]
  const thisWeekExpenses = expenses.filter((expense) => expense.date >= weekStartStr)
  const weekTotal = thisWeekExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  // Find most expensive category (by title keywords)
  const categoryTotals: { [key: string]: number } = {}
  expenses.forEach((expense) => {
    const title = expense.title.toLowerCase()
    let category = "Other"

    if (title.includes("food") || title.includes("lunch") || title.includes("dinner") || title.includes("breakfast")) {
      category = "Food"
    } else if (
      title.includes("transport") ||
      title.includes("uber") ||
      title.includes("bus") ||
      title.includes("taxi")
    ) {
      category = "Transport"
    } else if (title.includes("shopping") || title.includes("clothes") || title.includes("buy")) {
      category = "Shopping"
    } else if (title.includes("entertainment") || title.includes("movie") || title.includes("game")) {
      category = "Entertainment"
    }

    categoryTotals[category] = (categoryTotals[category] || 0) + expense.amount
  })

  const topCategory = Object.entries(categoryTotals).sort(([, a], [, b]) => b - a)[0]

  const isIncreasing = todayTotal > yesterdayTotal
  const difference = Math.abs(todayTotal - yesterdayTotal)

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700">Today vs Yesterday</p>
              <p className="text-2xl font-bold text-blue-900">{difference > 0 ? `₹${difference}` : "₹0"}</p>
            </div>
            {isIncreasing ? (
              <TrendingUp className="h-8 w-8 text-red-500" />
            ) : (
              <TrendingDown className="h-8 w-8 text-green-500" />
            )}
          </div>
          <p className="text-xs text-blue-600 mt-1">
            {isIncreasing ? "Higher than yesterday" : "Lower than yesterday"}
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-indigo-700">This Week</p>
              <p className="text-2xl font-bold text-indigo-900">₹{weekTotal}</p>
            </div>
            <Calendar className="h-8 w-8 text-indigo-500" />
          </div>
          <p className="text-xs text-indigo-600 mt-1">{thisWeekExpenses.length} transactions</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-cyan-50 to-cyan-100 border-cyan-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-cyan-700">Top Category</p>
              <p className="text-2xl font-bold text-cyan-900">{topCategory ? topCategory[0] : "None"}</p>
            </div>
            <Target className="h-8 w-8 text-cyan-500" />
          </div>
          <p className="text-xs text-cyan-600 mt-1">{topCategory ? `₹${topCategory[1]}` : "No expenses yet"}</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700">Avg per Day</p>
              <p className="text-2xl font-bold text-blue-900">
                ₹
                {expenses.length > 0
                  ? Math.round(
                      expenses.reduce((sum, expense) => sum + expense.amount, 0) /
                        Math.max(1, new Set(expenses.map((e) => e.date)).size),
                    )
                  : 0}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-500" />
          </div>
          <p className="text-xs text-blue-600 mt-1">Based on {new Set(expenses.map((e) => e.date)).size} days</p>
        </CardContent>
      </Card>
    </div>
  )
}
