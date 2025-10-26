import { BudgetConfig, Expense, BudgetStatus } from "@shared/schema";
import { startOfDay, differenceInDays, parseISO, format, isToday } from "date-fns";

/**
 * Calculate comprehensive budget status with automatic reallocation logic
 * 
 * Reallocation Algorithm:
 * 1. Calculate base daily budget (total / days in period)
 * 2. Track cumulative over/under spending from previous days
 * 3. Redistribute the difference across remaining days
 * 4. If overspent: reduce future daily budgets proportionally
 * 5. If underspent: increase future daily budgets proportionally
 */
export function calculateBudgetStatus(
  config: BudgetConfig | null,
  expenses: Expense[]
): BudgetStatus | null {
  if (!config) {
    return null;
  }

  const today = startOfDay(new Date());
  const startDate = startOfDay(parseISO(config.startDate));
  const endDate = startOfDay(parseISO(config.endDate));
  
  const totalDays = differenceInDays(endDate, startDate) + 1;
  const daysElapsed = Math.max(0, differenceInDays(today, startDate)) + 1;
  const daysRemaining = Math.max(0, differenceInDays(endDate, today) + 1);
  
  const isPeriodExpired = daysRemaining === 0;
  
  const baseDailyBudget = config.totalAmount / totalDays;
  
  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  const todayExpenses = expenses.filter(exp => 
    isToday(parseISO(exp.date))
  );
  const spentToday = todayExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  const pastExpenses = expenses.filter(exp => {
    const expDate = startOfDay(parseISO(exp.date));
    return expDate < today;
  });
  const spentInPast = pastExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  const shouldHaveSpentByYesterday = baseDailyBudget * Math.max(0, daysElapsed - 1);
  const cumulativeDifference = shouldHaveSpentByYesterday - spentInPast;
  
  let adjustedDailyBudget: number;
  let remainingToday: number;
  
  if (isPeriodExpired) {
    adjustedDailyBudget = 0;
    remainingToday = 0;
  } else {
    adjustedDailyBudget = Math.max(0, baseDailyBudget + (cumulativeDifference / Math.max(1, daysRemaining)));
    remainingToday = adjustedDailyBudget - spentToday;
  }
  
  const totalRemaining = config.totalAmount - totalSpent;
  const isOverBudget = remainingToday < 0;
  
  let statusText = "On Track";
  if (isPeriodExpired) {
    statusText = totalRemaining >= 0 ? "Period Complete" : "Over Budget";
  } else if (isOverBudget) {
    statusText = "Over Budget";
  } else if (adjustedDailyBudget > 0 && remainingToday > adjustedDailyBudget * 0.5) {
    statusText = "Under Budget";
  }
  
  return {
    dailyBudget: adjustedDailyBudget,
    spentToday,
    remainingToday,
    totalSpent,
    totalRemaining,
    daysElapsed,
    daysRemaining,
    isOverBudget,
    statusText,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), 'MMM d, yyyy');
}

export function formatDateShort(dateStr: string): string {
  return format(parseISO(dateStr), 'MMM d');
}
