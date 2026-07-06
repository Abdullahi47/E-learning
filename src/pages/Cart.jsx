import { useEffect, useMemo, useState } from 'react';
import { FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import Button from '../components/Button.jsx';
import { clearCart, getCartItems, removeFromCart } from '../services/cart.js';

export default function Cart() {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setItems(getCartItems());
  }, []);

  const total = useMemo(() => items.reduce((sum, item) => sum + item.price, 0), [items]);

  const handleRemove = (courseId) => {
    setItems(removeFromCart(courseId));
    setMessage('Course removed from cart.');
  };

  const handleCheckout = () => {
    if (!items.length) return;

    clearCart();
    setItems([]);
    setMessage('Purchase completed. Your selected courses are ready to learn.');
  };

  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">Shopping cart</p>
            <h1 className="section-title">Your selected courses</h1>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              Review the courses you added before checkout.
            </p>
          </div>

          <Button to="/courses" variant="outline">
            Browse Courses
          </Button>
        </div>

        {message && (
          <div className="mt-8 rounded-lg bg-teal-50 p-4 text-sm font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-100">
            {message}
          </div>
        )}

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-5">
            {items.length ? (
              items.map((item) => (
                <article
                  key={item.id}
                  className="grid gap-5 rounded-lg bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800 md:grid-cols-[180px_1fr_auto]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-36 w-full rounded-lg object-cover md:h-full"
                  />

                  <div>
                    <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-primary dark:bg-blue-950">
                      {item.category}
                    </span>

                    <h2 className="mt-3 text-xl font-extrabold text-slate-950 dark:text-white">
                      {item.title}
                    </h2>

                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      By {item.instructor}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
                      <span>{item.duration}</span>
                      <span>{item.level}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
                    <strong className="text-2xl text-slate-950 dark:text-white">
                      ${item.price}
                    </strong>

                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-bold text-red-600 transition hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950"
                    >
                      <FiTrash2 /> Remove
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <div className="rounded-lg bg-white p-10 text-center shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
                <FiShoppingCart className="mx-auto text-primary" size={42} />

                <h2 className="mt-4 text-2xl font-extrabold text-slate-950 dark:text-white">
                  Your cart is empty
                </h2>

                <p className="mt-3 text-slate-600 dark:text-slate-300">
                  Add a course from the course details page.
                </p>

                <Button to="/courses" className="mt-6">
                  Find Courses
                </Button>
              </div>
            )}
          </div>

          <aside className="h-max rounded-lg bg-white p-6 shadow-soft ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800 lg:sticky lg:top-28">
            <h2 className="text-xl font-extrabold text-slate-950 dark:text-white">
              Order Summary
            </h2>

            <div className="mt-5 grid gap-4 text-sm text-slate-600 dark:text-slate-300">
              <span className="flex items-center justify-between">
                <span>Courses</span>
                <strong>{items.length}</strong>
              </span>

              <span className="flex items-center justify-between">
                <span>Subtotal</span>
                <strong>${total}</strong>
              </span>

              <span className="flex items-center justify-between border-t border-slate-200 pt-4 text-lg text-slate-950 dark:border-slate-800 dark:text-white">
                <span>Total</span>
                <strong>${total}</strong>
              </span>
            </div>

            <Button className="mt-6 w-full" onClick={handleCheckout} disabled={!items.length}>
              Buy Now
            </Button>
          </aside>
        </div>
      </div>
    </section>
  );
}