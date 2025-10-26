import { Expense } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Truck, ShoppingCart, MoreHorizontal, Trash2 } from "lucide-react";
import { formatCurrency, formatDateShort } from "@/lib/budgetCalculations";
import { parseISO, isToday } from "date-fns";

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

const categoryIcons = {
  food: ShoppingBag,
  transport: Truck,
  shopping: ShoppingCart,
  other: MoreHorizontal,
};

const categoryColors = {
  food: "bg-chart-1/10 text-chart-1",
  transport: "bg-chart-2/10 text-chart-2",
  shopping: "bg-chart-4/10 text-chart-4",
  other: "bg-muted text-muted-foreground",
};

export function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  const todayExpenses = expenses.filter(exp => isToday(parseISO(exp.date)));
  const pastExpenses = expenses.filter(exp => !isToday(parseISO(exp.date)));

  if (expenses.length === 0) {
    return (
      <Card className="p-8 text-center" data-testid="card-expenses-empty">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
          <ShoppingBag className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2" data-testid="text-empty-title">No expenses yet</h3>
        <p className="text-sm text-muted-foreground" data-testid="text-empty-description">
          Add your first expense to start tracking your budget
        </p>
      </Card>
    );
  }

  const renderExpense = (expense: Expense) => {
    const Icon = categoryIcons[expense.category];
    const colorClass = categoryColors[expense.category];

    return (
      <Card
        key={expense.id}
        data-testid={`card-expense-${expense.id}`}
        className="p-4 hover-elevate"
      >
        <div className="flex items-center gap-4">
          <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${colorClass} flex items-center justify-center`}>
            <Icon className="w-5 h-5" />
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-base font-semibold text-foreground truncate">
              {expense.description || categoryIcons[expense.category].name}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatDateShort(expense.date)} • {expense.category}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <p className="text-xl font-bold text-foreground" data-testid={`text-expense-amount-${expense.id}`}>
              {formatCurrency(expense.amount)}
            </p>
            <Button
              size="icon"
              variant="ghost"
              data-testid={`button-delete-expense-${expense.id}`}
              onClick={() => onDelete(expense.id)}
              className="flex-shrink-0"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {todayExpenses.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3 px-1" data-testid="heading-today-expenses">
            Today
          </h3>
          <div className="space-y-2">
            {todayExpenses.map(renderExpense)}
          </div>
        </div>
      )}

      {pastExpenses.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3 px-1" data-testid="heading-earlier-expenses">
            Earlier
          </h3>
          <div className="space-y-2">
            {pastExpenses.map(renderExpense)}
          </div>
        </div>
      )}
    </div>
  );
}
