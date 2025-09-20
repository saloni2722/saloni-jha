"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { IndianRupeeIcon, ReceiptIcon } from "lucide-react"
import { MotivationalQuote } from "./motivational-quote"

interface ExpenseSummaryProps {
  totalAmount: number
  expenseCount: number
}

export function ExpenseSummary({ totalAmount, expenseCount }: ExpenseSummaryProps) {
  return (
    <div className="space-y-4">
      <MotivationalQuote />

      <Card className="bg-primary text-primary-foreground">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center">
            <IndianRupeeIcon className="w-4 h-4 mr-2" />
            Total Spent
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">₹{totalAmount.toFixed(2)}</div>
        </CardContent>
      </Card>

      <Card className="bg-accent text-accent-foreground">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center">
            <ReceiptIcon className="w-4 h-4 mr-2" />
            Total Expenses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{expenseCount}</div>
          <p className="text-sm opacity-80 mt-1">{expenseCount === 1 ? "expense" : "expenses"} recorded</p>
        </CardContent>
      </Card>

      <MotivationalQuote />
    </div>
  )
}
