import { useState } from 'react';
import type { CategoryType } from '../../features/categories/categoriesTypes';
import './CategoryForm.css';

interface Props {
  initialName?: string;
  initialType?: CategoryType;
  onCancel: () => void;
  onSubmit: (data: { name: string; type: CategoryType }) => void;
  submitText: string;
}

const CategoryForm = ({
  initialName = '',
  initialType = 'expense',
  onCancel,
  onSubmit,
  submitText,
}: Props) => {
  const [name, setName] = useState<string>(initialName);
  const [type, setType] = useState<CategoryType>(initialType);

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmed = name.trim();
    if (!trimmed) return;

    onSubmit({ name: trimmed, type });
  };

  return (
    <form className="form" onSubmit={onFormSubmit}>
      <label className="form__label">
        Name
        <input
          className="form__input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label className="form__label">
        Type
        <select
          className="form__input"
          value={type}
          onChange={(e) => setType(e.target.value as CategoryType)}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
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

export default CategoryForm;
