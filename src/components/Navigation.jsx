import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Navigation.css';

function Navigation() {
  const items = useSelector((state) => state.items);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="nav">
      <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} end>
        Home
      </NavLink>
      <NavLink
        to="/catalog"
        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
      >
        Catalog
      </NavLink>
      <NavLink
        to="/cart"
        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
      >
        Cart{count > 0 ? ` (${count})` : ''}
      </NavLink>
    </nav>
  );
}

export default Navigation;
