"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PlusIcon } from "lucide-react"

interface ExpenseFormProps {
  onAddExpense: (title: string, amount: number) => void
}

export function ExpenseForm({ onAddExpense }: ExpenseFormProps) {
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim() || !amount.trim()) {
      return
    }

    const numericAmount = Number.parseFloat(amount)
    if (isNaN(numericAmount) || numericAmount <= 0) {
      return
    }

    onAddExpense(title.trim(), numericAmount)
    setTitle("")
    setAmount("")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Expense Title</Label>
        <Input
          id="title"
          type="text"
          placeholder="e.g., Coffee, Lunch, Gas"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Amount (₹)</Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full"
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        disabled={!title.trim() || !amount.trim()}
      >
        <PlusIcon className="w-4 h-4 mr-2" />
        Add Expense
      </Button>
    </form>
  )
}
