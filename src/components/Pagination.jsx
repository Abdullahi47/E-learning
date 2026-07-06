export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {Array.from({ length: totalPages }).map((_, index) => {
        const pageNumber = index + 1;
        const active = pageNumber === page;
        return (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageChange(pageNumber)}
            className={`grid h-10 w-10 place-items-center rounded-lg text-sm font-bold transition ${active ? 'bg-primary text-white' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:text-primary dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800'}`}
          >
            {pageNumber}
          </button>
        );
      })}
    </div>
  );
}
