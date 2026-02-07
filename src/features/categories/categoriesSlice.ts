import { createSlice } from '@reduxjs/toolkit';
import type { CategoryWithId } from './categoriesTypes';
import { createCategory, deleteCategory, fetchCategories, updateCategory } from './categoriesThunks';

interface CategoriesState {
  items: CategoryWithId[];
  loading: boolean;
}

const initialState: CategoriesState = {
  items: [],
  loading: false,
};

export const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.loading = false;
      })

      .addCase(createCategory.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })

      .addCase(updateCategory.fulfilled, (state, action) => {
        state.items = state.items.map((c) => (c.id === action.payload.id ? action.payload : c));
      })

      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c.id !== action.payload);
      });
  },
});

export const categoriesReducer = categoriesSlice.reducer;
