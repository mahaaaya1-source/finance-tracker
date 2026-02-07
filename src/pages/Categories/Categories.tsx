import type { CategoryWithId } from '../../features/categories/categoriesTypes';
import './Categories.css';

interface Props {
  items: CategoryWithId[];
  loading: boolean;
  onAdd: () => void;
  onEdit: (cat: CategoryWithId) => void;
  onDelete: (id: string) => void;
}

const Categories = ({ items, loading, onAdd, onEdit, onDelete }: Props) => {
  return (
    <div className="page">
      <div className="cats__head">
        <h2 className="cats__title">Categories</h2>
        <button className="btn" type="button" onClick={onAdd}>
          Add
        </button>
      </div>

      {loading && <div className="hint">Loading...</div>}

      <div className="list">
        {items.map((c) => {
          const typeClass = c.type === 'income' ? 'type type--income' : 'type type--expense';
          return (
            <div className="item" key={c.id}>
              <div className="item__left">
                <div className="item__name">{c.name}</div>
              </div>

              <div className="item__right">
                <div className={typeClass}>{c.type === 'income' ? 'Income' : 'Expense'}</div>

                <button className="iconbtn" type="button" onClick={() => onEdit(c)}>
                  ✎
                </button>

                <button className="iconbtn" type="button" onClick={() => onDelete(c.id)}>
                  🗑
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
