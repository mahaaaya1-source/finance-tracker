import { useEffect, useMemo, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

import Layout from './components/Layout/Layout';
import Modal from './components/Modal/Modal';

import Home from './pages/Home/Home';
import Categories from './pages/Categories/Categories';

import { useAppDispatch, useAppSelector } from './app/hooks';

import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from './features/categories/categoriesThunks';

import {
  fetchTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from './features/transactions/transactionsThunks';

import type { CategoryWithId, CategoryType } from './features/categories/categoriesTypes';
import type { TransactionWithId } from './features/transactions/transactionsTypes';

import CategoryForm from './components/CategoryForm/CategoryForm';
import TransactionForm from './components/TransactionForm/TransactionForm';

const App = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const categoriesState = useAppSelector((s) => s.categories);
  const transactionsState = useAppSelector((s) => s.transactions);

  const [txModalOpen, setTxModalOpen] = useState<boolean>(false);
  const [txEditing, setTxEditing] = useState<TransactionWithId | null>(null);

  const [catModalOpen, setCatModalOpen] = useState<boolean>(false);
  const [catEditing, setCatEditing] = useState<CategoryWithId | null>(null);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchTransactions());
  }, [dispatch]);

  const onOpenAddTransaction = () => {
    setTxEditing(null);
    setTxModalOpen(true);
  };

  const onCloseTransaction = () => {
    setTxModalOpen(false);
    setTxEditing(null);
  };

  const onSubmitTransaction = async (data: {
    type: CategoryType;
    category: string;
    amount: number;
  }) => {
    if (txEditing) {
      await dispatch(
        updateTransaction({
          ...txEditing,
          category: data.category,
          amount: data.amount,
        })
      );
    } else {
      await dispatch(
        createTransaction({
          category: data.category,
          amount: data.amount,
        })
      );
    }
    onCloseTransaction();
  };

  const onEditTransaction = (tr: TransactionWithId) => {
    setTxEditing(tr);
    setTxModalOpen(true);
  };

  const onDeleteTransaction = async (id: string) => {
    const ok = window.confirm('Delete transaction?');
    if (!ok) return;
    await dispatch(deleteTransaction(id));
  };

  const onOpenAddCategory = () => {
    setCatEditing(null);
    setCatModalOpen(true);
  };

  const onCloseCategory = () => {
    setCatModalOpen(false);
    setCatEditing(null);
  };

  const onSubmitCategory = async (data: { name: string; type: CategoryType }) => {
    if (catEditing) {
      await dispatch(updateCategory({ ...catEditing, ...data }));
    } else {
      await dispatch(createCategory(data));
    }
    onCloseCategory();
  };

  const onEditCategory = (cat: CategoryWithId) => {
    setCatEditing(cat);
    setCatModalOpen(true);
  };

  const onDeleteCategory = async (id: string) => {
    const ok = window.confirm('Delete category?');
    if (!ok) return;
    await dispatch(deleteCategory(id));
  };

  const initialTxType: CategoryType = useMemo(() => {
    if (!txEditing) return 'expense';
    const found = categoriesState.items.find((c) => c.id === txEditing.category);
    return found ? found.type : 'expense';
  }, [txEditing, categoriesState.items]);

  return (
    <div className="container">
      <Layout
        onAdd={() => {
          navigate('/');
          onOpenAddTransaction();
        }}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              categories={categoriesState.items}
              transactions={transactionsState.items}
              onEdit={onEditTransaction}
              onDelete={onDeleteTransaction}
              loading={transactionsState.loading || categoriesState.loading}
            />
          }
        />
        <Route
          path="/categories"
          element={
            <Categories
              items={categoriesState.items}
              loading={categoriesState.loading}
              onAdd={onOpenAddCategory}
              onEdit={onEditCategory}
              onDelete={onDeleteCategory}
            />
          }
        />
      </Routes>

      <Modal open={txModalOpen} title="Add Expense/Income" onClose={onCloseTransaction}>
        <TransactionForm
          categories={categoriesState.items}
          initialType={initialTxType}
          initialCategoryId={txEditing?.category ?? ''}
          initialAmount={txEditing?.amount ?? 0}
          onCancel={onCloseTransaction}
          onSubmit={onSubmitTransaction}
          submitText="Save"
        />
      </Modal>

      <Modal
        open={catModalOpen}
        title={catEditing ? 'Edit Category' : 'Add Category'}
        onClose={onCloseCategory}
      >
        <CategoryForm
          initialName={catEditing?.name ?? ''}
          initialType={catEditing?.type ?? 'expense'}
          onCancel={onCloseCategory}
          onSubmit={onSubmitCategory}
          submitText="Save"
        />
      </Modal>
    </div>
  );
};

export default App;
