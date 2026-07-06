import { useState } from 'react';
import Button from './Button.jsx';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const subscribe = (event) => {
    event.preventDefault();
    setMessage(email.includes('@') ? 'Thanks for subscribing. Check your inbox soon.' : 'Please enter a valid email address.');
  };

  return (
    <section className="bg-primary py-14 text-white">
      <div className="container-shell grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
        <div>
          <p className="font-bold uppercase tracking-wide text-blue-100">Newsletter</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Get weekly learning paths and course updates.</h2>
        </div>
        <form onSubmit={subscribe} className="rounded-lg bg-white p-3 shadow-soft">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              placeholder="Enter your email"
              className="min-h-12 flex-1 rounded-lg border border-slate-200 px-4 text-slate-900 outline-none focus:border-primary"
            />
            <Button type="submit" variant="secondary" className="min-h-12">Subscribe</Button>
          </div>
          {message && <p className="mt-3 px-1 text-sm font-semibold text-slate-700">{message}</p>}
        </form>
      </div>
    </section>
  );
}
