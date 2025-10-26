import { z } from "zod";

// Budget Configuration Schema
export const budgetConfigSchema = z.object({
  id: z.string(),
  type: z.enum(["weekly", "monthly"]),
  totalAmount: z.number().positive(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
});

export const insertBudgetConfigSchema = budgetConfigSchema.omit({ id: true });

export type BudgetConfig = z.infer<typeof budgetConfigSchema>;
export type InsertBudgetConfig = z.infer<typeof insertBudgetConfigSchema>;

// Expense Schema
export const expenseSchema = z.object({
  id: z.string(),
  amount: z.number().positive(),
  description: z.string().min(1, "Description is required"),
  date: z.string().datetime(),
  category: z.enum(["food", "transport", "shopping", "other"]),
});

export const insertExpenseSchema = expenseSchema.omit({ id: true });

export type Expense = z.infer<typeof expenseSchema>;
export type InsertExpense = z.infer<typeof insertExpenseSchema>;

// Budget Status Type (calculated, not stored)
export type BudgetStatus = {
  dailyBudget: number;
  spentToday: number;
  remainingToday: number;
  totalSpent: number;
  totalRemaining: number;
  daysElapsed: number;
  daysRemaining: number;
  isOverBudget: boolean;
  statusText: string;
};
