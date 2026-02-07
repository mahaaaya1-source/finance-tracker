import dayjs from 'dayjs';
import type { CategoryWithId } from '../../features/categories/categoriesTypes';
import type { TransactionWithId } from '../../features/transactions/transactionsTypes';
import './Home.css';

interface Props {
  categories: CategoryWithId[];
  transactions: TransactionWithId[];
  onEdit: (tr: TransactionWithId) => void;
  onDelete: (id: string) => void;
  loading: boolean;
}

const Home = ({ categories, transactions, onEdit, onDelete, loading }: Props) => {
  const categoriesMap = new Map(categories.map((c) => [c.id, c]));

  const visibleTransactions = transactions
    .filter((t) => categoriesMap.has(t.category)) 
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const total = visibleTransactions.reduce((sum, t) => {
    const cat = categoriesMap.get(t.category);
    if (!cat) return sum;
    return cat.type === 'income' ? sum + t.amount : sum - t.amount;
  }, 0);

  return (
    <div className="page">
      <div className="total">
        <span>Total:</span>
        <span className="total__value">{total} KGS</span>
      </div>

      {loading && <div className="hint">Loading...</div>}

      <div className="list">
        {visibleTransactions.map((t) => {
          const cat = categoriesMap.get(t.category)!;
          const sign = cat.type === 'income' ? '+' : '-';
          const amountClass = cat.type === 'income' ? 'sum sum--plus' : 'sum sum--minus';

          return (
            <div className="item" key={t.id}>
              <div className="item__left">
                <div className="item__date">{dayjs(t.createdAt).format('DD.MM.YYYY HH:mm:ss')}</div>
                <div className="item__name">{cat.name}</div>
              </div>

              <div className="item__right">
                <div className={amountClass}>
                  {sign}
                  {t.amount} KGS
                </div>

                <button className="iconbtn" type="button" onClick={() => onEdit(t)}>
                  ✎
                </button>

                <button className="iconbtn" type="button" onClick={() => onDelete(t.id)}>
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

export default Home;
