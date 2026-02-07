export type CategoryType = 'income' | 'expense';

export interface Category {
  name: string;
  type: CategoryType;
}

export interface CategoryWithId extends Category {
  id: string;
}
