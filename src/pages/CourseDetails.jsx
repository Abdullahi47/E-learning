import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiCheckCircle, FiClock, FiShoppingCart, FiStar, FiUsers } from 'react-icons/fi';
import { getCourseById, getCourses } from '../services/api.js';
import { addToCart } from '../services/cart.js';
import Button from '../components/Button.jsx';
import CourseCard from '../components/CourseCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enrollmentMessage, setEnrollmentMessage] = useState('');
  const [cartMessage, setCartMessage] = useState('');

  useEffect(() => {
    Promise.all([getCourseById(id), getCourses()])
      .then(([selected, allCourses]) => {
        setCourse(selected);
        setRelated(
          allCourses
            .filter((item) => item.category === selected.category && item.id !== selected.id)
            .slice(0, 3)
        );
      })
      .catch(() => setError('Course not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleEnroll = () => {
    const user = localStorage.getItem('learnsphere_user');

    if (user) {
      navigate(`/learn/${course.id}`);
      return;
    }

    setEnrollmentMessage(
      `You selected ${course.title}. Create an account or login to finish enrollment.`
    );
  };

  const handleAddToCart = () => {
    const result = addToCart(course);
    setCartMessage(result.added ? 'Course added to cart.' : 'This course is already in your cart.');
  };

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="container-shell section-padding text-center text-lg font-bold text-red-600">
        {error}
      </div>
    );
  }

  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <img
              src={course.image}
              alt={course.title}
              className="h-[420px] w-full rounded-lg object-cover shadow-soft"
            />

            <div className="mt-8">
              <span className="rounded-lg bg-blue-50 px-3 py-1 text-sm font-bold text-primary dark:bg-blue-950">
                {course.category}
              </span>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight text-slate-950 dark:text-white sm:text-5xl">
                {course.title}
              </h1>

              <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
                {course.description}
              </p>
            </div>

            <div className="mt-10 rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
              <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">
                What you will learn
              </h2>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {course.objectives.map((objective) => (
                  <div key={objective} className="flex gap-3 text-slate-700 dark:text-slate-200">
                    <FiCheckCircle className="mt-1 shrink-0 text-secondary" />
                    <span>{objective}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
              <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">
                Curriculum
              </h2>

              <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
                {course.curriculum.map((lesson, index) => (
                  <div key={lesson} className="flex items-center justify-between gap-4 py-4">
                    <span className="font-semibold text-slate-800 dark:text-slate-100">
                      {index + 1}. {lesson}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">Module</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
              <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">
                Instructor
              </h2>
              <p className="mt-3 font-bold text-primary">{course.instructor}</p>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                {course.instructorBio}
              </p>
            </div>
          </div>

          <aside className="h-max rounded-lg bg-white p-6 shadow-soft ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800 lg:sticky lg:top-28">
            <div className="text-4xl font-extrabold text-slate-950 dark:text-white">
              ${course.price}
            </div>

            <Button className="mt-5 w-full" onClick={handleEnroll}>
              Enroll Now
            </Button>

            <Button variant="outline" className="mt-3 w-full" onClick={handleAddToCart}>
              <FiShoppingCart /> Add to Cart
            </Button>

            {cartMessage && (
              <div className="mt-4 rounded-lg bg-blue-50 p-4 text-sm font-semibold text-primary dark:bg-blue-950">
                {cartMessage}

                <Button to="/cart" variant="ghost" className="mt-3 w-full py-2.5">
                  View Cart
                </Button>
              </div>
            )}

            {enrollmentMessage && (
              <div className="mt-4 rounded-lg bg-teal-50 p-4 text-sm font-semibold leading-6 text-teal-800 dark:bg-teal-950 dark:text-teal-100">
                {enrollmentMessage}

                <Button
                  to={`/login?redirect=/learn/${course.id}`}
                  variant="secondary"
                  className="mt-3 w-full py-2.5"
                >
                  Continue to Login
                </Button>
              </div>
            )}

            <div className="mt-6 grid gap-4 text-sm text-slate-600 dark:text-slate-300">
              <span className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <FiClock /> Duration
                </span>
                <strong>{course.duration}</strong>
              </span>

              <span className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <FiStar /> Rating
                </span>
                <strong>{course.rating} ({course.reviews})</strong>
              </span>

              <span className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <FiUsers /> Students
                </span>
                <strong>{course.students.toLocaleString()}</strong>
              </span>

              <span className="flex items-center justify-between">
                <span>Level</span>
                <strong>{course.level}</strong>
              </span>
            </div>
          </aside>
        </div>
        <div className="mt-16">
          <p className="eyebrow">Related courses</p>
          <h2 className="section-title">Keep building this skill</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.length ? (
              related.map((item) => <CourseCard key={item.id} course={item} />)
            ) : (
              <p className="text-slate-500">More related courses are coming soon.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}