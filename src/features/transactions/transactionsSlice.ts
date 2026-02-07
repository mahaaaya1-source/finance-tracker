import { createSlice } from '@reduxjs/toolkit';
import type { TransactionWithId } from './transactionsTypes';
import {
  createTransaction,
  deleteTransaction,
  fetchTransactions,
  updateTransaction,
} from './transactionsThunks';

interface TransactionsState {
  items: TransactionWithId[];
  loading: boolean;
}

const initialState: TransactionsState = {
  items: [],
  loading: false,
};

export const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTransactions.rejected, (state) => {
        state.loading = false;
      })

      .addCase(createTransaction.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })

      .addCase(updateTransaction.fulfilled, (state, action) => {
        state.items = state.items.map((t) => (t.id === action.payload.id ? action.payload : t));
      })

      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      });
  },
});

export const transactionsReducer = transactionsSlice.reducer;
