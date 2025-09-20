"use client"

import { useState, useEffect } from "react"
import { ExpenseForm } from "@/components/expense-form"
import { ExpenseList } from "@/components/expense-list"
import { ExpenseSummary } from "@/components/expense-summary"
import { DailyLimit } from "@/components/daily-limit"
import { LimitWarning } from "@/components/limit-warning"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ExpenseInsights } from "@/components/expense-insights"
import { MotivationalBanner } from "@/components/motivational-banner"
import { ExpenseFormQuote } from "@/components/expense-form-quote"

export interface Expense {
  id: string
  title: string
  amount: number
  date: string
}

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([])

  // Load expenses from localStorage on component mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses")
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }
  }, [])

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  const addExpense = (title: string, amount: number) => {
    const newExpense: Expense = {
      id: Date.now().toString(),
      title,
      amount,
      date: new Date().toISOString().split("T")[0], // YYYY-MM-DD format
    }
    setExpenses((prev) => [newExpense, ...prev])
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  const today = new Date().toISOString().split("T")[0]
  const todayExpenses = expenses.filter((expense) => expense.date === today)
  const todayTotal = todayExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  const [dailyLimit, setDailyLimit] = useState<number>(0)
  useEffect(() => {
    const savedLimit = localStorage.getItem("dailyLimit")
    if (savedLimit) {
      setDailyLimit(Number.parseFloat(savedLimit))
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 text-balance">Daily Expense Tracker</h1>
          <p className="text-muted-foreground text-lg">Keep track of your daily spending with ease</p>
        </div>

        <div className="mb-6">
          <LimitWarning todayTotal={todayTotal} dailyLimit={dailyLimit} />
        </div>

        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
          <div className="lg:col-span-1 space-y-4">
            <ExpenseSummary totalAmount={totalAmount} expenseCount={expenses.length} />
            <DailyLimit todayTotal={todayTotal} />
          </div>

          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-semibold">Add New Expense</CardTitle>
              </CardHeader>
              <CardContent>
                <ExpenseForm onAddExpense={addExpense} />
              </CardContent>
            </Card>
            <ExpenseFormQuote />
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-4 text-foreground">Expense Insights</h2>
          <ExpenseInsights expenses={expenses} todayTotal={todayTotal} />
        </div>

        <div className="mt-8">
          <MotivationalBanner />
        </div>

        {/* Expense List */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Recent Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
