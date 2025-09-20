"use client"

import { Button } from "@/components/ui/button"
import { TrashIcon, CalendarIcon, IndianRupeeIcon } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseListProps {
  expenses: Expense[]
  onDeleteExpense: (id: string) => void
}

export function ExpenseList({ expenses, onDeleteExpense }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-muted-foreground mb-2">
          <IndianRupeeIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
        </div>
        <p className="text-muted-foreground text-lg">No expenses recorded yet</p>
        <p className="text-muted-foreground text-sm">Add your first expense above to get started</p>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="flex items-center justify-between p-4 bg-card border border-border rounded-lg hover:shadow-sm transition-shadow"
        >
          <div className="flex-1">
            <h3 className="font-medium text-card-foreground text-lg">{expense.title}</h3>
            <div className="flex items-center text-muted-foreground text-sm mt-1">
              <CalendarIcon className="w-4 h-4 mr-1" />
              {formatDate(expense.date)}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xl font-semibold text-primary">₹{expense.amount.toFixed(2)}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDeleteExpense(expense.id)}
              className="text-destructive hover:text-destructive-foreground hover:bg-destructive border-destructive/20"
            >
              <TrashIcon className="w-4 h-4" />
              <span className="sr-only">Delete expense</span>
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
