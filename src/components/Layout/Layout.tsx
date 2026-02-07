import { NavLink } from 'react-router-dom';
import './Layout.css';

interface Props {
  onAdd: () => void;
}

const Layout = ({ onAdd }: Props) => {
  return (
    <header className="topbar">
      <div className="topbar__title">Finance Tracker</div>

      <nav className="topbar__nav">
        <NavLink className="topbar__link" to="/categories">
          Categories
        </NavLink>

        <button className="topbar__link topbar__btn" onClick={onAdd} type="button">
          Add
        </button>
      </nav>
    </header>
  );
};

export default Layout;
