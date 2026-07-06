import { useEffect, useMemo, useState } from 'react';
import CourseCard from '../components/CourseCard.jsx';
import FilterSidebar from '../components/FilterSidebar.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import Pagination from '../components/Pagination.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { getCourses } from '../services/api.js';

const initialFilters = {
  category: 'All',
  price: 'All',
  level: 'All',
};

const pageSize = 6;

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState('popular');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getCourses()
      .then(setCourses)
      .catch(() => setError('Unable to load courses. Please try again later.'))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => [...new Set(courses.map((course) => course.category))], [courses]);

  const filteredCourses = useMemo(() => {
    const results = courses
      .filter((course) => course.title.toLowerCase().includes(query.toLowerCase()) || course.instructor.toLowerCase().includes(query.toLowerCase()))
      .filter((course) => filters.category === 'All' || course.category === filters.category)
      .filter((course) => filters.level === 'All' || course.level === filters.level)
      .filter((course) => {
        if (filters.price === 'Under $50') return course.price < 50;
        if (filters.price === '$50 - $80') return course.price >= 50 && course.price <= 80;
        if (filters.price === 'Over $80') return course.price > 80;
        if (filters.price === 'Free') return course.price === 0;
        return true;
      });

    return [...results].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'newest') return b.id - a.id;
      return b.students - a.students;
    });
  }, [courses, filters, query, sortBy]);

  const totalPages = Math.ceil(filteredCourses.length / pageSize);
  const paginatedCourses = filteredCourses.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    setPage(1);
  }, [query, filters, sortBy]);

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="eyebrow">Course library</p>
          <h1 className="section-title">Browse career-ready courses</h1>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            Search, filter, and compare courses by topic, level, price, rating, and popularity.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
          <FilterSidebar filters={filters} onChange={updateFilter} onReset={() => setFilters(initialFilters)} categories={categories} />

          <div>
            <div className="grid gap-4 rounded-lg bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800 md:grid-cols-[1fr_220px]">
              <SearchBar value={query} onChange={setQuery} placeholder="Search by title or instructor..." />
              <select className="input-field" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>

            {loading && <LoadingSpinner />}
            {error && <div className="mt-8 rounded-lg bg-red-50 p-5 font-semibold text-red-700">{error}</div>}
            {!loading && !error && (
              <>
                <p className="mt-6 text-sm font-semibold text-slate-500 dark:text-slate-400">{filteredCourses.length} courses found</p>
                {paginatedCourses.length ? (
                  <div className="mt-5 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {paginatedCourses.map((course) => <CourseCard key={course.id} course={course} />)}
                  </div>
                ) : (
                  <div className="mt-8 rounded-lg bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
                    No courses match your filters.
                  </div>
                )}
                <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
