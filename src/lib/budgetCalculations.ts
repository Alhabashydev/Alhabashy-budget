import type { Budget, BudgetStatusKey, Expense, FirstDayOfWeek, SortKey, TransactionFiltersState } from '../types';
import { clamp, normalizeText } from './formatters';
import {
  daysRemainingInclusive,
  getCurrentMonthRange,
  getCurrentWeekRange,
  isDateInRange,
  parseDate,
  type DateRange,
} from './dateUtils';

export const sumExpenses = (expenses: Expense[]): number =>
  expenses.reduce((total, expense) => total + expense.amount, 0);

export const getExpensesInRange = (expenses: Expense[], range: DateRange): Expense[] =>
  expenses.filter((expense) => isDateInRange(expense.date, range));

export const calculateTotalSpentThisWeek = (
  expenses: Expense[],
  firstDayOfWeek: FirstDayOfWeek,
  referenceDate: Date = new Date(),
): number => sumExpenses(getExpensesInRange(expenses, getCurrentWeekRange(firstDayOfWeek, referenceDate)));

export const calculateTotalSpentThisMonth = (
  expenses: Expense[],
  budget: Budget,
  referenceDate: Date = new Date(),
): number => sumExpenses(getExpensesInRange(expenses, getCurrentMonthRange(budget.monthlyStartDate, referenceDate)));

export const calculateWeeklyRemaining = (weeklyBudget: number, weeklySpent: number): number => weeklyBudget - weeklySpent;

export const calculateMonthlyRemaining = (monthlyBudget: number, monthlySpent: number): number => monthlyBudget - monthlySpent;

export const calculateBudgetPercentage = (spent: number, budget: number): number => {
  if (budget <= 0) return 0;
  return (spent / budget) * 100;
};

export const calculateDailySafeToSpend = (monthlyRemaining: number, monthEnd: Date): number => {
  const daysLeft = daysRemainingInclusive(monthEnd);
  return Math.max(0, monthlyRemaining / daysLeft);
};

export const detectBudgetStatus = (percentage: number): BudgetStatusKey => {
  if (percentage >= 100) return 'overBudget';
  if (percentage >= 90) return 'closeToLimit';
  if (percentage >= 70) return 'watch';
  return 'onTrack';
};

export const getStatusColorClass = (status: BudgetStatusKey): string => {
  const map: Record<BudgetStatusKey, string> = {
    onTrack: 'text-app-success bg-app-success/10 border-app-success/20',
    watch: 'text-app-warning bg-app-warning/10 border-app-warning/20',
    closeToLimit: 'text-app-orange bg-app-orange/10 border-app-orange/20',
    overBudget: 'text-app-danger bg-app-danger/10 border-app-danger/20',
  };
  return map[status];
};

export const groupExpensesByDate = (expenses: Expense[]): Record<string, Expense[]> => {
  return expenses.reduce<Record<string, Expense[]>>((groups, expense) => {
    groups[expense.date] = groups[expense.date] ? [...groups[expense.date], expense] : [expense];
    return groups;
  }, {});
};

export const groupExpensesByCategory = (expenses: Expense[]): { category: string; total: number; count: number }[] => {
  const groups = expenses.reduce<Record<string, { category: string; total: number; count: number }>>((acc, expense) => {
    const existing = acc[expense.category] ?? { category: expense.category, total: 0, count: 0 };
    acc[expense.category] = {
      ...existing,
      total: existing.total + expense.amount,
      count: existing.count + 1,
    };
    return acc;
  }, {});

  return Object.values(groups).sort((a, b) => b.total - a.total);
};

export const sortExpenses = (expenses: Expense[], sort: SortKey): Expense[] => {
  const copy = [...expenses];
  return copy.sort((a, b) => {
    if (sort === 'highest') return b.amount - a.amount;
    if (sort === 'lowest') return a.amount - b.amount;
    const diff = parseDate(b.date).getTime() - parseDate(a.date).getTime();
    return sort === 'newest' ? diff : -diff;
  });
};

export const filterAndSortTransactions = (expenses: Expense[], filters: TransactionFiltersState): Expense[] => {
  const search = normalizeText(filters.search);

  const filtered = expenses.filter((expense) => {
    const values = [expense.title, expense.category, expense.notes ?? '', expense.paymentMethod, expense.place ?? '']
      .join(' ')
      .toLowerCase();
    const matchesSearch = !search || values.includes(search);
    const matchesCategory = filters.category === 'all' || expense.category === filters.category;
    const matchesPayment = filters.paymentMethod === 'all' || expense.paymentMethod === filters.paymentMethod;
    const date = parseDate(expense.date);
    const matchesFrom = !filters.fromDate || date >= parseDate(filters.fromDate);
    const matchesTo = !filters.toDate || date <= parseDate(filters.toDate);
    return matchesSearch && matchesCategory && matchesPayment && matchesFrom && matchesTo;
  });

  return sortExpenses(filtered, filters.sort);
};

export const getBudgetSummary = (expenses: Expense[], budget: Budget, firstDayOfWeek: FirstDayOfWeek) => {
  const weekRange = getCurrentWeekRange(firstDayOfWeek);
  const monthRange = getCurrentMonthRange(budget.monthlyStartDate);
  const weeklySpent = sumExpenses(getExpensesInRange(expenses, weekRange));
  const monthlySpent = sumExpenses(getExpensesInRange(expenses, monthRange));
  const weeklyRemaining = calculateWeeklyRemaining(budget.weeklyAmount, weeklySpent);
  const monthlyRemaining = calculateMonthlyRemaining(budget.monthlyAmount, monthlySpent);
  const weeklyPercentage = calculateBudgetPercentage(weeklySpent, budget.weeklyAmount);
  const monthlyPercentage = calculateBudgetPercentage(monthlySpent, budget.monthlyAmount);

  return {
    weekRange,
    monthRange,
    weeklySpent,
    monthlySpent,
    weeklyRemaining,
    monthlyRemaining,
    weeklyPercentage,
    monthlyPercentage,
    weeklyStatus: detectBudgetStatus(weeklyPercentage),
    monthlyStatus: detectBudgetStatus(monthlyPercentage),
    safeToSpendToday: calculateDailySafeToSpend(monthlyRemaining, monthRange.end),
    clampedWeeklyPercentage: clamp(weeklyPercentage, 0, 100),
    clampedMonthlyPercentage: clamp(monthlyPercentage, 0, 100),
  };
};
