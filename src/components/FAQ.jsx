import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

export default function FAQ({ items }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-lg bg-white shadow-sm ring-1 ring-slate-200 dark:divide-slate-800 dark:bg-slate-900 dark:ring-slate-800">
      {items.map((item, index) => (
        <div key={item.question}>
          <button
            type="button"
            onClick={() => setActive(active === index ? -1 : index)}
            className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-bold text-slate-950 dark:text-white"
          >
            {item.question}
            <FiChevronDown className={`shrink-0 transition ${active === index ? 'rotate-180 text-primary' : ''}`} />
          </button>
          {active === index && <p className="px-6 pb-5 leading-7 text-slate-600 dark:text-slate-300">{item.answer}</p>}
        </div>
      ))}
    </div>
  );
}
