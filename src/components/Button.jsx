import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-primary text-white hover:bg-blue-700 focus:ring-blue-200',
  secondary: 'bg-secondary text-white hover:bg-teal-600 focus:ring-teal-200',
  outline: 'border border-slate-300 bg-white text-slate-800 hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100',
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',
};

export default function Button({ children, to, type = 'button', variant = 'primary', className = '', ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold shadow-sm transition focus:outline-none focus:ring-4 ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
