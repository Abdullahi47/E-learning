import Button from './Button.jsx';

export default function FilterSidebar({ filters, onChange, onReset, categories }) {
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const prices = ['All', 'Free', 'Under $50', '$50 - $80', 'Over $80'];

  return (
    <aside className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">Filters</h2>
        <button type="button" onClick={onReset} className="text-sm font-bold text-primary">Reset</button>
      </div>
      <div className="mt-6 grid gap-5">
        <label>
          <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Category</span>
          <select className="input-field" value={filters.category} onChange={(event) => onChange('category', event.target.value)}>
            {['All', ...categories].map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>
        <label>
          <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Price</span>
          <select className="input-field" value={filters.price} onChange={(event) => onChange('price', event.target.value)}>
            {prices.map((price) => <option key={price}>{price}</option>)}
          </select>
        </label>
        <label>
          <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Level</span>
          <select className="input-field" value={filters.level} onChange={(event) => onChange('level', event.target.value)}>
            {levels.map((level) => <option key={level}>{level}</option>)}
          </select>
        </label>
        <Button variant="outline" onClick={onReset} className="w-full py-2.5">Clear Filters</Button>
      </div>
    </aside>
  );
}
