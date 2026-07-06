import { motion } from 'framer-motion';
import { FiPlayCircle, FiSearch } from 'react-icons/fi';
import Button from './Button.jsx';

export default function Hero() {
  return (
    <section className="overflow-hidden bg-white dark:bg-slate-950">
      <div className="container-shell grid min-h-[calc(100vh-5rem)] items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="eyebrow">Learn skills that move you forward</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
            Build your future with expert-led online courses.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Discover practical lessons in development, design, analytics, business, and more. Learn at your pace with guided projects and trusted instructors.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/courses"><FiSearch /> Explore Courses</Button>
            <Button to="/about" variant="outline"><FiPlayCircle /> How It Works</Button>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-5">
            {[
              ['60K+', 'Students'],
              ['120+', 'Courses'],
              ['4.8/5', 'Average Rating'],
            ].map(([value, label]) => (
              <div key={label}>
                <div className="text-2xl font-extrabold text-primary">{value}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="relative" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
            alt="Students collaborating around a laptop"
            className="h-[520px] w-full rounded-lg object-cover shadow-soft"
          />
          <div className="absolute -bottom-6 left-6 right-6 rounded-lg bg-white p-5 shadow-soft dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Live workshop</p>
                <h2 className="mt-1 font-bold text-slate-950 dark:text-white">React Project Sprint</h2>
              </div>
              <span className="rounded-lg bg-accent px-3 py-2 text-sm font-bold text-white">Today</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
