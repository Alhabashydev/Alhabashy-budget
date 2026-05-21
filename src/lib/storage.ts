import type { AppData } from '../types';
import { createInitialAppData } from '../data/demoData';

const STORAGE_KEY = 'budgetflow:v1';

export const loadAppData = (): AppData => {
  if (typeof localStorage === 'undefined') return createInitialAppData();

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const initial = createInitialAppData();
    saveAppData(initial);
    return initial;
  }

  try {
    const parsed = JSON.parse(raw) as AppData;
    if (!Array.isArray(parsed.expenses) || !parsed.budget || !parsed.settings || !Array.isArray(parsed.categories)) {
      throw new Error('Invalid stored data');
    }
    return parsed;
  } catch {
    const initial = createInitialAppData();
    saveAppData(initial);
    return initial;
  }
};

export const saveAppData = (data: AppData): void => {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const clearAppData = (): void => {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
};

export const exportAppData = (data: AppData): string => JSON.stringify(data, null, 2);
