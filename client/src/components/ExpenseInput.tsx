import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertExpenseSchema } from "@shared/schema";
import { z } from "zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ShoppingBag, Truck, ShoppingCart, MoreHorizontal, Plus } from "lucide-react";

const expenseFormSchema = insertExpenseSchema.extend({
  amount: z.string().min(1, "Amount is required").refine(
    (val) => !isNaN(Number(val)) && Number(val) > 0,
    "Must be a positive number"
  ),
});

type ExpenseForm = Omit<z.infer<typeof expenseFormSchema>, "amount"> & { amount: string };

interface ExpenseInputProps {
  onSubmit: (expense: Omit<z.infer<typeof insertExpenseSchema>, "date">) => void;
  isPending?: boolean;
}

const categories = [
  { value: "food" as const, label: "Food", icon: ShoppingBag },
  { value: "transport" as const, label: "Transport", icon: Truck },
  { value: "shopping" as const, label: "Shopping", icon: ShoppingCart },
  { value: "other" as const, label: "Other", icon: MoreHorizontal },
];

export function ExpenseInput({ onSubmit, isPending }: ExpenseInputProps) {
  const form = useForm<ExpenseForm>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: {
      amount: "",
      description: "",
      category: "other",
      date: new Date().toISOString(),
    },
  });

  const handleSubmit = (data: ExpenseForm) => {
    const currentCategory = data.category;
    onSubmit({
      amount: Number(data.amount),
      description: data.description,
      category: data.category,
    });
    form.reset({
      amount: "",
      description: "",
      category: currentCategory,
      date: new Date().toISOString(),
    });
  };

  const selectedCategory = form.watch("category");

  return (
    <Card className="p-6" data-testid="card-expense-input">
      <h2 className="text-xl font-semibold text-foreground mb-4">Add Expense</h2>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">Amount</FormLabel>
                <FormControl>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg text-muted-foreground">
                      $
                    </span>
                    <Input
                      {...field}
                      data-testid="input-expense-amount"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      className="pl-8 h-11 text-lg font-semibold"
                      inputMode="decimal"
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">Category</FormLabel>
                <FormControl>
                  <div className="grid grid-cols-4 gap-2">
                    {categories.map((cat) => {
                      const Icon = cat.icon;
                      const isSelected = selectedCategory === cat.value;
                      return (
                        <button
                          key={cat.value}
                          type="button"
                          data-testid={`button-category-${cat.value}`}
                          onClick={() => field.onChange(cat.value)}
                          className={`
                            min-h-11 px-2 py-2 rounded-lg border transition-all
                            flex flex-col items-center gap-1
                            ${
                              isSelected
                                ? "border-primary bg-primary/5 text-primary"
                                : "border-border bg-background text-muted-foreground hover-elevate"
                            }
                          `}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="text-xs font-medium">{cat.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">Description</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    data-testid="input-expense-description"
                    placeholder="What did you buy?"
                    className="h-11"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            data-testid="button-add-expense"
            className="w-full h-11"
            disabled={isPending}
          >
            <Plus className="w-4 h-4 mr-2" />
            {isPending ? "Adding..." : "Add Expense"}
          </Button>
        </form>
      </Form>
    </Card>
  );
}
