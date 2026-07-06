import { FiStar } from 'react-icons/fi';

export default function TestimonialCard({ name, text, image }) {
  return (
    <article className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
      <div className="flex gap-1 text-accent">
        {Array.from({ length: 5 }).map((_, index) => <FiStar key={index} fill="currentColor" />)}
      </div>
      <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">"{text}"</p>
      <div className="mt-6 flex items-center gap-3">
        <img src={image} alt={name} className="h-12 w-12 rounded-lg object-cover" />
        <div>
          <h3 className="font-bold text-slate-950 dark:text-white">{name}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Verified student</p>
        </div>
      </div>
    </article>
  );
}
