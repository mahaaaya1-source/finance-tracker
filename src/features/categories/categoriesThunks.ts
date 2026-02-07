import { createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../api/axios';
import type { Category, CategoryWithId } from './categoriesTypes';

export const fetchCategories = createAsyncThunk<CategoryWithId[]>(
  'categories/fetchAll',
  async () => {
    const { data } = await api.get<Record<string, Category> | null>('/categories.json');

    if (!data) return [];

    return Object.entries(data).map(([id, category]) => ({
      ...category,
      id,
    }));
  }
);

export const createCategory = createAsyncThunk<CategoryWithId, Category>(
  'categories/create',
  async (category) => {
    const { data } = await api.post<{ name: string }>('/categories.json', category);

    return {
      ...category,
      id: data.name,
    };
  }
);

export const updateCategory = createAsyncThunk<CategoryWithId, CategoryWithId>(
  'categories/update',
  async (category) => {
    await api.put(`/categories/${category.id}.json`, {
      name: category.name,
      type: category.type,
    });

    return category;
  }
);

export const deleteCategory = createAsyncThunk<string, string>(
  'categories/delete',
  async (id) => {
    await api.delete(`/categories/${id}.json`);
    return id;
  }
);
