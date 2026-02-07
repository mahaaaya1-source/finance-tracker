import { useMemo, useState } from 'react';
import type { CategoryWithId, CategoryType } from '../../features/categories/categoriesTypes';
import './TransactionForm.css';

interface Props {
  categories: CategoryWithId[];
  initialType?: CategoryType;
  initialCategoryId?: string;
  initialAmount?: number;
  onCancel: () => void;
  onSubmit: (data: { type: CategoryType; category: string; amount: number }) => void;
  submitText: string;
}

const TransactionForm = ({
  categories,
  initialType = 'expense',
  initialCategoryId = '',
  initialAmount = 0,
  onCancel,
  onSubmit,
  submitText,
}: Props) => {
  const [type, setType] = useState<CategoryType>(initialType);
  const [category, setCategory] = useState<string>(initialCategoryId);
  const [amount, setAmount] = useState<string>(initialAmount ? String(initialAmount) : '');

  const filteredCategories = useMemo(
    () => categories.filter((c) => c.type === type),
    [categories, type]
  );

  const onTypeChange = (nextType: CategoryType) => {
    setType(nextType);
    setCategory('');
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parsed = Number(amount);
    if (!category) return;
    if (!Number.isFinite(parsed) || parsed <= 0) return;

    onSubmit({ type, category, amount: parsed });
  };

  return (
    <form className="form" onSubmit={onFormSubmit}>
      <label className="form__label">
        Type
        <select
          className="form__input"
          value={type}
          onChange={(e) => onTypeChange(e.target.value as CategoryType)}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </label>

      <label className="form__label">
        Category
        <select
          className="form__input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select category</option>
          {filteredCategories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <label className="form__label">
        Amount
        <div className="amount">
        <input
            type="number"
            min="1"
            className="form__input"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
        />

          <span className="amount__cur">KGS</span>
        </div>
      </label>

      <div className="form__actions">
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn--primary">
          {submitText}
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
