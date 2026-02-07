import { createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../api/axios';
import type { Transaction, TransactionWithId } from './transactionsTypes';

export const fetchTransactions = createAsyncThunk<TransactionWithId[]>(
  'transactions/fetchAll',
  async () => {
    const { data } = await api.get<Record<string, Transaction> | null>('/transactions.json');

    if (!data) return [];

    return Object.entries(data).map(([id, tr]) => ({
      ...tr,
      id,
    }));
  }
);

export const createTransaction = createAsyncThunk<TransactionWithId, Omit<Transaction, 'createdAt'>>(
  'transactions/create',
  async (payload) => {
    const createdAt = new Date().toISOString();

    const body: Transaction = {
      ...payload,
      createdAt,
    };

    const { data } = await api.post<{ name: string }>('/transactions.json', body);

    return {
      ...body,
      id: data.name,
    };
  }
);

export const updateTransaction = createAsyncThunk<TransactionWithId, TransactionWithId>(
  'transactions/update',
  async (tr) => {
    
    await api.put(`/transactions/${tr.id}.json`, {
      category: tr.category,
      amount: tr.amount,
      createdAt: tr.createdAt,
    });

    return tr;
  }
);

export const deleteTransaction = createAsyncThunk<string, string>(
  'transactions/delete',
  async (id) => {
    await api.delete(`/transactions/${id}.json`);
    return id;
  }
);
