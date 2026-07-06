import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiBookOpen, FiMenu, FiMoon, FiShoppingCart, FiSun, FiX } from 'react-icons/fi';
import Button from './Button.jsx';
import { getCartItems } from '../services/cart.js';

const links = [
  { label: 'Home', path: '/' },
  { label: 'Courses', path: '/courses' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar({ darkMode, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const navClass = ({ isActive }) =>
    `text-sm font-semibold transition hover:text-primary ${
      isActive ? 'text-primary' : 'text-slate-700 dark:text-slate-200'
    }`;

  useEffect(() => {
    const updateCartCount = () => setCartCount(getCartItems().length);

    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);
    window.addEventListener('storage', updateCartCount);

    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
      window.removeEventListener('storage', updateCartCount);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <nav className="container-shell flex h-20 items-center justify-between">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary text-white">
            <FiBookOpen size={24} />
          </span>
          <span className="text-xl font-extrabold text-slate-950 dark:text-white">
            ilbax courses
          </span>
        </NavLink>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} className={navClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <NavLink
            to="/cart"
            className="relative grid h-11 w-11 place-items-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-200"
            aria-label="Shopping cart"
          >
            <FiShoppingCart />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full bg-accent px-1 text-xs font-extrabold text-white">
                {cartCount}
              </span>
            )}
          </NavLink>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-200"
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>

          <Button to="/login" className="py-2.5">
            Login
          </Button>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200 text-slate-800 lg:hidden dark:border-slate-700 dark:text-white"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-5 shadow-soft lg:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <NavLink key={link.path} to={link.path} className={navClass} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}

            <NavLink to="/cart" className={navClass} onClick={() => setOpen(false)}>
              Cart ({cartCount})
            </NavLink>

            <div className="flex items-center gap-3 pt-2">
              <Button to="/login" className="flex-1 py-2.5" onClick={() => setOpen(false)}>
                Login
              </Button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="Toggle dark mode"
                className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                {darkMode ? <FiSun /> : <FiMoon />}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}