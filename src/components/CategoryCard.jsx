import { FiArrowRight } from 'react-icons/fi';

export default function CategoryCard({ icon: Icon, title, count }) {
  return (
    <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-soft dark:bg-slate-900 dark:ring-slate-800">
      <div className="flex items-center justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-lg bg-teal-50 text-secondary dark:bg-teal-950">
          <Icon size={24} />
        </span>
        <FiArrowRight className="text-slate-400" />
      </div>
      <h3 className="mt-5 text-lg font-extrabold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{count} courses</p>
    </div>
  );
}
