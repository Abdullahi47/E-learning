import { useEffect, useState } from 'react';
import { FiBarChart2, FiBriefcase, FiCode, FiCpu, FiPenTool, FiShield } from 'react-icons/fi';
import { getCourses } from '../services/api.js';
import Hero from '../components/Hero.jsx';
import SearchBar from '../components/SearchBar.jsx';
import CourseCard from '../components/CourseCard.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import InstructorCard from '../components/InstructorCard.jsx';
import TestimonialCard from '../components/TestimonialCard.jsx';
import FAQ from '../components/FAQ.jsx';
import Newsletter from '../components/Newsletter.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import Button from '../components/Button.jsx';

const categories = [
  { title: 'Web Development', count: 36, icon: FiCode },
  { title: 'Data Science', count: 22, icon: FiBarChart2 },
  { title: 'Design', count: 18, icon: FiPenTool },
  { title: 'Business', count: 26, icon: FiBriefcase },
  { title: 'IT & Security', count: 14, icon: FiShield },
  { title: 'Productivity', count: 19, icon: FiCpu },
];

const instructors = [
  { name: 'Maya Chen', role: 'Frontend Architect', students: 18250, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80' },
  { name: 'Dr. Aisha Patel', role: 'Data Scientist', students: 24840, image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' },
  { name: 'Lucas Martinez', role: 'Growth Strategist', students: 9700, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
  { name: 'Sofia Garcia', role: 'Mobile Engineer', students: 8950, image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80' },
];

const testimonials = [
  { name: 'Amelia Roberts', text: 'The React course helped me build a portfolio project that actually got interviews.', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80' },
  { name: 'Brian Otieno', text: 'Lessons are practical, clear, and short enough to fit around my university schedule.', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80' },
  { name: 'Lina Morgan', text: 'I liked the projects most. They made the certificates feel earned, not decorative.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80' },
];

const faqs = [
  { question: 'Can I learn at my own pace?', answer: 'Yes. Every course includes on-demand lessons, downloadable resources, and project milestones you can complete on your schedule.' },
  { question: 'Do courses include certificates?', answer: 'Yes. You receive a certificate after completing all lessons, quizzes, and the final course project.' },
  { question: 'Are the courses beginner-friendly?', answer: 'Many courses are designed for beginners, and each course card shows the recommended skill level before you enroll.' },
  { question: 'Can I access courses on mobile?', answer: 'The platform is fully responsive, so lessons, dashboards, forms, and course pages work across phones, tablets, and desktops.' },
];

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourses()
      .then((data) => setCourses(data.slice(0, 6)))
      .finally(() => setLoading(false));
  }, []);

  const visibleCourses = courses.filter((course) => course.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <Hero />

      <section className="section-padding">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Search courses</p>
            <h2 className="section-title">Find the right course for your next goal.</h2>
            <div className="mt-8">
              <SearchBar value={query} onChange={setQuery} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-slate-950">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Featured courses</p>
              <h2 className="section-title">Popular learning paths</h2>
            </div>
            <Button to="/courses" variant="outline">View All Courses</Button>
          </div>
          {loading ? <LoadingSpinner /> : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleCourses.map((course) => <CourseCard key={course.id} course={course} />)}
            </div>
          )}
        </div>
      </section>

      <section className="section-padding">
        <div className="container-shell">
          <div className="text-center">
            <p className="eyebrow">Categories</p>
            <h2 className="section-title">Explore skills by topic</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => <CategoryCard key={category.title} {...category} />)}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-slate-950">
        <div className="container-shell">
          <div className="text-center">
            <p className="eyebrow">Popular instructors</p>
            <h2 className="section-title">Learn from experienced mentors</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {instructors.map((instructor) => <InstructorCard key={instructor.name} {...instructor} />)}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-shell">
          <div className="grid gap-6 md:grid-cols-4">
            {[
              ['60K+', 'Active students'],
              ['120+', 'Expert courses'],
              ['35+', 'Industry mentors'],
              ['92%', 'Completion satisfaction'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg bg-white p-6 text-center shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
                <div className="text-3xl font-extrabold text-primary">{value}</div>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-slate-950">
        <div className="container-shell">
          <div className="text-center">
            <p className="eyebrow">Student testimonials</p>
            <h2 className="section-title">What learners say</h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => <TestimonialCard key={testimonial.name} {...testimonial} />)}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-shell">
          <div className="text-center">
            <p className="eyebrow">FAQ</p>
            <h2 className="section-title">Questions before you enroll?</h2>
          </div>
          <div className="mt-10">
            <FAQ items={faqs} />
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
