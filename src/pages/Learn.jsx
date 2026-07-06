import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiCheckCircle, FiClock, FiLock, FiPlayCircle } from 'react-icons/fi';
import { getCourseById } from '../services/api.js';
import Button from '../components/Button.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

export default function Learn() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [activeLesson, setActiveLesson] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const user = localStorage.getItem('learnsphere_user');

    if (!user) {
      navigate(`/login?redirect=/learn/${id}`);
      return;
    }

    getCourseById(id)
      .then(setCourse)
      .catch(() => setError('Course not found.'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="container-shell section-padding text-center">
        <p className="text-lg font-bold text-red-600">{error}</p>
        <Button to="/courses" className="mt-5">
          Back to Courses
        </Button>
      </div>
    );
  }

  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">Learning classroom</p>
            <h1 className="section-title">{course.title}</h1>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Welcome back. Continue your lesson and track your progress.
            </p>
          </div>

          <Button to={`/courses/${course.id}`} variant="outline">
            Course Details
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="overflow-hidden rounded-lg bg-slate-950 shadow-soft">
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/SqcY0GlETPk"
                title={`${course.title} lesson video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="border-t border-slate-800 p-5 text-white">
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <FiPlayCircle /> Lesson {activeLesson + 1}
                </span>
                <span className="flex items-center gap-2">
                  <FiClock /> {course.duration}
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold">
                {course.curriculum[activeLesson]}
              </h2>

              <p className="mt-3 leading-7 text-slate-300">
                Watch the lesson, then choose the next module from the course curriculum.
              </p>
            </div>
          </div>

          <aside className="h-max rounded-lg bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800 lg:sticky lg:top-28">
            <h2 className="text-xl font-extrabold text-slate-950 dark:text-white">
              Course Curriculum
            </h2>

            <div className="mt-5 grid gap-3">
              {course.curriculum.map((lesson, index) => (
                <button
                  key={lesson}
                  type="button"
                  onClick={() => setActiveLesson(index)}
                  className={`flex items-center gap-3 rounded-lg border p-4 text-left transition ${
                    activeLesson === index
                      ? 'border-primary bg-blue-50 text-primary dark:bg-blue-950'
                      : 'border-slate-200 text-slate-700 hover:border-primary dark:border-slate-800 dark:text-slate-200'
                  }`}
                >
                  {index <= activeLesson ? (
                    <FiCheckCircle className="shrink-0 text-secondary" />
                  ) : (
                    <FiLock className="shrink-0" />
                  )}

                  <span className="font-semibold">
                    {index + 1}. {lesson}
                  </span>
                </button>
              ))}
            </div>

            <Link to="/courses" className="mt-5 block text-center text-sm font-bold text-primary">
              Browse more courses
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}