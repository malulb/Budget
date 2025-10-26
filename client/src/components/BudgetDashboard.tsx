import { BudgetStatus } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { CheckCircle, AlertCircle, MinusCircle, TrendingDown, TrendingUp } from "lucide-react";
import { formatCurrency } from "@/lib/budgetCalculations";

interface BudgetDashboardProps {
  status: BudgetStatus;
}

export function BudgetDashboard({ status }: BudgetDashboardProps) {
  const getStatusIcon = () => {
    if (status.isOverBudget) {
      return <AlertCircle className="w-8 h-8" />;
    }
    if (status.remainingToday > status.dailyBudget * 0.5) {
      return <CheckCircle className="w-8 h-8" />;
    }
    return <MinusCircle className="w-8 h-8" />;
  };

  const statusColor = status.isOverBudget 
    ? "text-budget-danger" 
    : status.remainingToday > status.dailyBudget * 0.5
    ? "text-budget-success"
    : "text-foreground";

  const statusBgColor = status.isOverBudget
    ? "bg-destructive/10"
    : status.remainingToday > status.dailyBudget * 0.5
    ? "bg-budget-success/10"
    : "bg-muted/50";

  return (
    <Card className="p-6 border-2" data-testid="card-budget-status">
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">
            Today's Budget
          </p>
          <p className="text-base font-semibold text-foreground">
            {formatCurrency(status.dailyBudget)}
          </p>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${statusBgColor}`}>
          <div className={statusColor}>
            {getStatusIcon()}
          </div>
          <span className={`text-sm font-semibold ${statusColor}`} data-testid="text-budget-status">
            {status.statusText}
          </span>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-baseline gap-2 mb-2">
          <span className={`text-5xl font-bold ${statusColor}`} data-testid="text-remaining-amount">
            {formatCurrency(Math.abs(status.remainingToday))}
          </span>
          {status.isOverBudget && (
            <TrendingDown className="w-6 h-6 text-budget-danger" />
          )}
          {!status.isOverBudget && status.remainingToday > status.dailyBudget * 0.5 && (
            <TrendingUp className="w-6 h-6 text-budget-success" />
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          {status.isOverBudget ? "Over budget today" : "Remaining today"}
        </p>
      </div>

      <div className="w-full h-2 bg-muted rounded-full mb-6 overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${
            status.isOverBudget ? "bg-budget-danger" : "bg-budget-success"
          }`}
          style={{
            width: `${Math.min(100, Math.max(0, status.dailyBudget > 0 ? (status.spentToday / status.dailyBudget) * 100 : 0))}%`,
          }}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Spent Today</p>
          <p className="text-base font-semibold text-foreground" data-testid="text-spent-today">
            {formatCurrency(status.spentToday)}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Total Spent</p>
          <p className="text-base font-semibold text-foreground" data-testid="text-total-spent">
            {formatCurrency(status.totalSpent)}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Days Left</p>
          <p className="text-base font-semibold text-foreground" data-testid="text-days-remaining">
            {status.daysRemaining}
          </p>
        </div>
      </div>

      {status.daysRemaining > 0 && status.dailyBudget > 0 && 
       Math.abs(status.dailyBudget - (status.totalRemaining / status.daysRemaining)) > 0.01 && (
        <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
          <p className="text-xs text-foreground">
            💡 Budget adjusted: {status.remainingToday > 0 ? "Extra" : "Reduced"} daily allowance due to {status.remainingToday > 0 ? "underspending" : "overspending"}
          </p>
        </div>
      )}
    </Card>
  );
}
