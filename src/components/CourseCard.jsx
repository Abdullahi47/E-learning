import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiClock, FiStar, FiUsers } from 'react-icons/fi';
import Button from './Button.jsx';

export default function CourseCard({ course }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="group overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-soft dark:bg-slate-900 dark:ring-slate-800"
    >
      <Link to={`/courses/${course.id}`}>
        <img src={course.image} alt={course.title} className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
      </Link>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-primary dark:bg-blue-950">{course.category}</span>
          <span className="text-lg font-extrabold text-slate-950 dark:text-white">${course.price}</span>
        </div>
        <h3 className="mt-4 min-h-14 text-lg font-extrabold leading-7 text-slate-950 dark:text-white">
          <Link to={`/courses/${course.id}`} className="hover:text-primary">{course.title}</Link>
        </h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">By {course.instructor}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-2"><FiStar className="text-accent" /> {course.rating} ({course.reviews})</span>
          <span className="flex items-center gap-2"><FiUsers /> {course.students.toLocaleString()}</span>
          <span className="flex items-center gap-2"><FiClock /> {course.duration}</span>
          <span className="font-semibold text-secondary">{course.level}</span>
        </div>
        <Button to={`/courses/${course.id}`} className="mt-5 w-full py-2.5">View Details</Button>
      </div>
    </motion.article>
  );
}
