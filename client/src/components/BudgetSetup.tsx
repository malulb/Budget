import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Calendar, DollarSign } from "lucide-react";
import { addDays, addWeeks, format } from "date-fns";
import { InsertBudgetConfig } from "@shared/schema";

const budgetSetupSchema = z.object({
  totalAmount: z.string().min(1, "Amount is required").refine(
    (val) => !isNaN(Number(val)) && Number(val) > 0,
    "Must be a positive number"
  ),
  type: z.enum(["weekly", "monthly"]),
});

type BudgetSetupForm = z.infer<typeof budgetSetupSchema>;

interface BudgetSetupProps {
  onComplete: (config: InsertBudgetConfig) => void;
}

export function BudgetSetup({ onComplete }: BudgetSetupProps) {
  const [selectedType, setSelectedType] = useState<"weekly" | "monthly">("weekly");

  const form = useForm<BudgetSetupForm>({
    resolver: zodResolver(budgetSetupSchema),
    defaultValues: {
      totalAmount: "",
      type: "weekly",
    },
  });

  const onSubmit = (data: BudgetSetupForm) => {
    const startDate = new Date();
    const endDate = data.type === "weekly" 
      ? addDays(startDate, 6) 
      : addDays(startDate, 29);

    const config: InsertBudgetConfig = {
      type: data.type,
      totalAmount: Number(data.totalAmount),
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
    };

    onComplete(config);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <DollarSign className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground mb-2">
            Set Your Budget
          </h1>
          <p className="text-sm text-muted-foreground">
            Choose your budget period and enter the total amount
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-medium">Budget Period</FormLabel>
                  <FormControl>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        data-testid="button-period-weekly"
                        onClick={() => {
                          setSelectedType("weekly");
                          field.onChange("weekly");
                        }}
                        className={`
                          min-h-11 px-4 py-3 rounded-lg border-2 transition-all
                          flex flex-col items-center gap-1
                          ${
                            selectedType === "weekly"
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-border bg-background text-muted-foreground hover-elevate"
                          }
                        `}
                      >
                        <Calendar className="w-5 h-5" />
                        <span className="text-sm font-medium">Weekly</span>
                        <span className="text-xs opacity-75">7 days</span>
                      </button>
                      <button
                        type="button"
                        data-testid="button-period-monthly"
                        onClick={() => {
                          setSelectedType("monthly");
                          field.onChange("monthly");
                        }}
                        className={`
                          min-h-11 px-4 py-3 rounded-lg border-2 transition-all
                          flex flex-col items-center gap-1
                          ${
                            selectedType === "monthly"
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-border bg-background text-muted-foreground hover-elevate"
                          }
                        `}
                      >
                        <Calendar className="w-5 h-5" />
                        <span className="text-sm font-medium">Monthly</span>
                        <span className="text-xs opacity-75">30 days</span>
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="totalAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-medium">Total Budget Amount</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        {...field}
                        data-testid="input-budget-amount"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        className="pl-10 h-11 text-lg"
                        inputMode="decimal"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              data-testid="button-start-tracking"
              className="w-full h-11"
              size="default"
            >
              Start Tracking
            </Button>
          </form>
        </Form>

        <div className="mt-6 p-4 rounded-lg bg-muted/50">
          <p className="text-xs text-muted-foreground text-center">
            Your budget will automatically adjust daily based on your spending patterns
          </p>
        </div>
      </Card>
    </div>
  );
}
