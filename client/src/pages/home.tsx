import { useState, useEffect } from "react";
import { BudgetConfig, Expense, InsertBudgetConfig, InsertExpense } from "@shared/schema";
import { BudgetSetup } from "@/components/BudgetSetup";
import { BudgetDashboard } from "@/components/BudgetDashboard";
import { ExpenseInput } from "@/components/ExpenseInput";
import { ExpenseList } from "@/components/ExpenseList";
import { OfflineIndicator } from "@/components/OfflineIndicator";
import { Button } from "@/components/ui/button";
import { Settings, RefreshCw } from "lucide-react";
import { calculateBudgetStatus } from "@/lib/budgetCalculations";
import { nanoid } from "nanoid";

export default function Home() {
  const [budgetConfig, setBudgetConfig] = useState<BudgetConfig | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedConfig = localStorage.getItem("budgetConfig");
      const savedExpenses = localStorage.getItem("expenses");

      if (savedConfig) {
        const parsed = JSON.parse(savedConfig);
        setBudgetConfig(parsed);
      }
      if (savedExpenses) {
        const parsed = JSON.parse(savedExpenses);
        setExpenses(Array.isArray(parsed) ? parsed : []);
      }
    } catch (error) {
      console.error("Failed to load data from localStorage:", error);
      localStorage.removeItem("budgetConfig");
      localStorage.removeItem("expenses");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSetupComplete = (config: InsertBudgetConfig) => {
    const newConfig: BudgetConfig = {
      ...config,
      id: nanoid(),
    };
    setBudgetConfig(newConfig);
    localStorage.setItem("budgetConfig", JSON.stringify(newConfig));
  };

  const handleAddExpense = (expenseData: Omit<InsertExpense, "date">) => {
    const newExpense: Expense = {
      ...expenseData,
      id: nanoid(),
      date: new Date().toISOString(),
    };
    const updatedExpenses = [newExpense, ...expenses];
    setExpenses(updatedExpenses);
    localStorage.setItem("expenses", JSON.stringify(updatedExpenses));
  };

  const handleDeleteExpense = (id: string) => {
    const updatedExpenses = expenses.filter(exp => exp.id !== id);
    setExpenses(updatedExpenses);
    localStorage.setItem("expenses", JSON.stringify(updatedExpenses));
  };

  const handleReset = () => {
    const userConfirmed = window.confirm("Are you sure you want to reset your budget? This will delete all data.");
    if (userConfirmed) {
      setBudgetConfig(null);
      setExpenses([]);
      localStorage.removeItem("budgetConfig");
      localStorage.removeItem("expenses");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <RefreshCw className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (!budgetConfig) {
    return <BudgetSetup onComplete={handleSetupComplete} />;
  }

  const budgetStatus = calculateBudgetStatus(budgetConfig, expenses);

  return (
    <div className="min-h-screen bg-background pb-20">
      <OfflineIndicator />
      
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-foreground">Budget Tracker</h1>
              <p className="text-xs text-muted-foreground">
                {budgetConfig.type === "weekly" ? "Weekly" : "Monthly"} Budget
              </p>
            </div>
            <Button
              size="icon"
              variant="ghost"
              data-testid="button-reset-budget"
              onClick={handleReset}
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 space-y-6 max-w-2xl">
        {budgetStatus && <BudgetDashboard status={budgetStatus} />}
        
        <ExpenseInput onSubmit={handleAddExpense} />
        
        <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} />
      </div>
    </div>
  );
}
